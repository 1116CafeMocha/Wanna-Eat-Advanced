package com.waterdragon.wannaeat_be_payment_service.service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import com.waterdragon.wannaeat_be_payment_service.client.OrderServiceClient;
import com.waterdragon.wannaeat_be_payment_service.client.ReservationServiceClient;
import com.waterdragon.wannaeat_be_payment_service.client.RestaurantServiceClient;
import com.waterdragon.wannaeat_be_payment_service.client.UserServiceClient;
import com.waterdragon.wannaeat_be_payment_service.client.dto.request.MenuNameMapInternalRequestDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.request.OrderListLockInternalRequestDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.request.OrderPaidCntEditInternalRequestDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.request.OrderPaidCntEditListInternalRequestDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.request.SsafyPaymentPasswordValidateRequestDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.MenuDetailIdPriceRestaurantNameInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.MenuNameMapInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.OrderDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.OrderDetailLockInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.OrderListLockInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.ReservationDetailResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.ReservationIdRestaurantIdDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.RestaurantMerchantIdDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.InvalidOrderUpdateException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.InvalidPaymentException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.InvalidPriceException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.InvalidUserPasswordException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.MenuCountRequestMoreThanUnpaidException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.MenuNameMapNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.MenuNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.OrderListNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.ReservationFailedException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.ReservationNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.RestaurantNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.dto.request.PaymentMenuRequestDto;
import com.waterdragon.wannaeat_be_payment_service.dto.request.SsafyPaymentDepositRequestDto;
import com.waterdragon.wannaeat_be_payment_service.dto.request.SsafyPaymentOrderRequestDto;
import com.waterdragon.wannaeat_be_payment_service.dto.response.ResponseDto;
import com.waterdragon.wannaeat_be_payment_service.dto.response.SsafyPaymentResponseDto;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class SsafyPaymentServiceImpl implements SsafyPaymentService {

	private final RestaurantServiceClient restaurantServiceClient;
	private final UserServiceClient userServiceClient;
	@Value("${ssafypay.api-key}")
	private String API_KEY;

	@Value("${ssafypay.payment-request-url}")
	private String PAYMENT_REQUEST_URL;

	private final ReservationServiceClient reservationServiceClient;
	private final OrderServiceClient orderServiceClient;

	private final RestTemplate restTemplate = new RestTemplate();

	/**
	 * 주문 싸피페이 메소드
	 *
	 * @param ssafyPaymentOrderRequestDto 주문 결제요청 정보
	 * @return SsafyPaymentResponseDto 결제 완료 정보
	 */
	@Override
	@Transactional
	public SsafyPaymentResponseDto ssafyPay(SsafyPaymentOrderRequestDto ssafyPaymentOrderRequestDto, Long userId) {

		// 예약 url 검증
		String reservationUrl = ssafyPaymentOrderRequestDto.getReservationUrl();
		ResponseEntity<ResponseDto<ReservationIdRestaurantIdDetailInternalResponseDto>> reservationResponseEntity =
			reservationServiceClient.getDetailRestaurantIdByUrl(reservationUrl);
		if (reservationResponseEntity == null || reservationResponseEntity.getBody() == null
			|| reservationResponseEntity.getBody().getData() == null) {
			throw new ReservationNotFoundException("해당 예약 url의 식당 id를 찾을 수 없습니다. menuId: " + reservationUrl);
		}

		// 식당 검증 및 merchantId
		ResponseEntity<ResponseDto<RestaurantMerchantIdDetailInternalResponseDto>> restaurantResponseEntity =
			restaurantServiceClient.getDetailRestaurantMerchantIdById(
				reservationResponseEntity.getBody().getData().getRestaurantId());
		if (restaurantResponseEntity == null || restaurantResponseEntity.getBody() == null
			|| restaurantResponseEntity.getBody().getData() == null) {
			throw new RestaurantNotFoundException("해당 예약 url의 식당 id를 찾을 수 없습니다. menuId: " + reservationUrl);
		}

		// 유저 결제 비밀번호 검증
		SsafyPaymentPasswordValidateRequestDto ssafyPaymentPasswordValidateRequestDto =
			SsafyPaymentPasswordValidateRequestDto.builder()
				.userId(userId)
				.userPassword(ssafyPaymentOrderRequestDto.getUserPassword())
				.build();
		if (!userServiceClient.validatePaymentPassword(ssafyPaymentPasswordValidateRequestDto)) {
			throw new InvalidUserPasswordException(
				"입력하신 유저 비밀번호가 일치하지 않습니다. 입력한 비밀번호 : " + ssafyPaymentOrderRequestDto.getUserPassword());
		}

		// 결제 금액 계산
		int totalPrice = 0;
		List<PaymentMenuRequestDto> menuItems = ssafyPaymentOrderRequestDto.getPaymentMenuRequestDtos();

		// 식당 이름
		String restaurantName = null;

		for (PaymentMenuRequestDto menuItem : menuItems) {
			// Order 존재여부 확인 (락 없이 조회)
			ResponseEntity<ResponseDto<OrderDetailInternalResponseDto>> orderResponseEntity =
				orderServiceClient.getDetailOrderById(menuItem.getOrderId());
			if (orderResponseEntity == null || orderResponseEntity.getBody() == null
				|| orderResponseEntity.getBody().getData() == null) {
				throw new ReservationNotFoundException("해당 메뉴의 주문 id를 찾을 수 없습니다. orderId: " + menuItem.getOrderId());
			}
			OrderDetailInternalResponseDto orderDetailInternalResponseDto =
				orderResponseEntity.getBody().getData();

			// Menu 존재여부 확인
			ResponseEntity<ResponseDto<MenuDetailIdPriceRestaurantNameInternalResponseDto>> menuResponseEntity =
				restaurantServiceClient.getDetailMenuIdPriceById(menuItem.getMenuId());
			if (menuResponseEntity == null || menuResponseEntity.getBody() == null
				|| menuResponseEntity.getBody().getData() == null) {
				throw new MenuNotFoundException("해당 메뉴를 찾을 수 없습니다. menuId: " + menuItem.getMenuId());
			}
			MenuDetailIdPriceRestaurantNameInternalResponseDto menuDetailIdPriceRestaurantNameInternalResponseDto =
				menuResponseEntity.getBody().getData();

			if (restaurantName == null) {
				restaurantName = menuResponseEntity.getBody().getData().getRestaurantName();
			}

			// 재고 확인 (totalCnt, paidCnt 비교)
			int stock = orderDetailInternalResponseDto.getTotalCnt() - orderDetailInternalResponseDto.getPaidCnt();
			if (menuItem.getMenuCount() > stock) {
				throw new MenuCountRequestMoreThanUnpaidException(
					"미결제 수량은 " + menuItem.getMenuCount() + "개 미만인 " + stock + "개입니다.");
			}

			totalPrice += menuDetailIdPriceRestaurantNameInternalResponseDto.getMenuPrice() * menuItem.getMenuCount();
			log.info("메뉴 아이디 : " + menuDetailIdPriceRestaurantNameInternalResponseDto.getMenuId());
			log.info("메뉴 가격 : " + menuDetailIdPriceRestaurantNameInternalResponseDto.getMenuPrice());
			log.info("메뉴 결제 수량 : " + menuItem.getMenuCount());
		}

		/////////////
		
		// 우선 결제 요청에 대한 모든 orderIds 추출
		List<Long> orderIds = ssafyPaymentOrderRequestDto.getPaymentMenuRequestDtos().stream()
			.map(PaymentMenuRequestDto::getOrderId)
			.collect(Collectors.toList());

		OrderListLockInternalRequestDto orderListLockInternalRequestDto =
			OrderListLockInternalRequestDto.builder()
				.orderIds(orderIds)
				.build();
		
		// 여러 주문에 대해 PESSIMISTIC_WRITE 락을 동시에 걸기
		// 동시 직전에 들어온 트랜잭션이 해당 주문 id에 접근하고 있다면 여기서 Lock이 걸린다.
		// 직전 트랜잭션이 모두 수행되고 락이 풀리고, 밑에 내려가면 결제 수량 미스매칭이 나서 예외를 던지게 된다.
		ResponseEntity<ResponseDto<OrderListLockInternalResponseDto>> orderListResponseEntity =
			orderServiceClient.getListLockOrderByIds(orderListLockInternalRequestDto);
		if (orderListResponseEntity == null || orderListResponseEntity.getBody() == null
			|| orderListResponseEntity.getBody().getData() == null
			|| orderListResponseEntity.getBody().getData().getOrderDetailLockInternalResponseDtos() == null) {
			throw new OrderListNotFoundException("해당 주문들을 비관적으로 찾을 수 없습니다. orderIds: " + orderIds);
		}
		List<OrderDetailLockInternalResponseDto> orderDetailLockInternalResponseDtos =
			orderListResponseEntity.getBody().getData().getOrderDetailLockInternalResponseDtos();

		// 메뉴 id들에 대한 이름 저장 map 생성
		Set<Long> menuIds = ssafyPaymentOrderRequestDto.getPaymentMenuRequestDtos().stream()
			.map(PaymentMenuRequestDto::getMenuId)
			.collect(Collectors.toSet());
		MenuNameMapInternalRequestDto menuNameMapInternalRequestDto = MenuNameMapInternalRequestDto.builder()
			.menuIds(menuIds)
			.build();
		log.info("menuNameMapInternalRequestDto : " + menuNameMapInternalRequestDto);
		ResponseEntity<ResponseDto<MenuNameMapInternalResponseDto>> menuNameMapResponseEntity =
			restaurantServiceClient.getMapMenuNameByIds(menuNameMapInternalRequestDto);
		if (menuNameMapResponseEntity == null || menuNameMapResponseEntity.getBody() == null
			|| menuNameMapResponseEntity.getBody().getData() == null
			|| menuNameMapResponseEntity.getBody().getData().getMenuNameMap() == null) {
			throw new MenuNameMapNotFoundException("해당 메뉴들에 해당하는 메뉴 이름 Map을 찾을 수 없습니다. menuIds: " + menuIds);
		}
		Map<Long, String> menuNameMap = menuNameMapResponseEntity.getBody().getData().getMenuNameMap();

		// 조회한 orderDetailLockInternalResponse들을 map에다가 저장 후, 메뉴 이름 추가
		Map<Long, OrderDetailLockInternalResponseDto> orderMap = new HashMap<>();
		for (OrderDetailLockInternalResponseDto dto : orderDetailLockInternalResponseDtos) {
			orderMap.put(dto.getOrderId(), dto);
		}
		for (Long orderId : orderMap.keySet()) {
			OrderDetailLockInternalResponseDto orderDetailLockInternalResponseDto = orderMap.get(orderId);
			Long menuId = orderDetailLockInternalResponseDto.getMenuId();
			orderDetailLockInternalResponseDto.setMenuName(menuNameMap.get(menuId));
		}

		List<OrderPaidCntEditInternalRequestDto> list = new ArrayList<>();

		for (PaymentMenuRequestDto menuRequestDto : ssafyPaymentOrderRequestDto.getPaymentMenuRequestDtos()) {
			OrderDetailLockInternalResponseDto orderDetailLockInternalResponseDto =
				orderMap.get(menuRequestDto.getOrderId());

			// 결제 요청 수량 유효성 검증
			int remainingCount =
				orderDetailLockInternalResponseDto.getTotalCnt() - orderDetailLockInternalResponseDto.getPaidCnt();
			if (remainingCount < menuRequestDto.getMenuCount()) {
				throw new MenuCountRequestMoreThanUnpaidException(
					orderDetailLockInternalResponseDto.getMenuName() + "의 남은 미결제 수량 " + remainingCount + "보다 결제 요청 수량"
						+ menuRequestDto.getMenuCount() + "이 많습니다.");
			}

			// 결제 요청 수량 리스트에 paidCnt 차감 담기
			OrderPaidCntEditInternalRequestDto orderPaidCntEditInternalRequestDto = OrderPaidCntEditInternalRequestDto.builder()
				.orderId(orderDetailLockInternalResponseDto.getOrderId())
				.paidMenuCnt(menuRequestDto.getMenuCount())
				.build();
			list.add(orderPaidCntEditInternalRequestDto);
		}

		OrderPaidCntEditListInternalRequestDto orderPaidCntEditListInternalRequestDto =
			OrderPaidCntEditListInternalRequestDto.builder()
				.orderPaidCntEditInternalRequestDtos(list)
				.build();
		// 결제 요청 수량 리스트만큼 paidCnt 수량 차감
		if (!orderServiceClient.editOrderPaidCnt(orderPaidCntEditListInternalRequestDto)) {
			throw new InvalidOrderUpdateException("주문 수량이 정상적으로 업데이트 되지 않았습니다.");
		}

		// 오늘 날짜를 "yyyyMMdd" 형식으로 변환 (예: 20240408)
		String transmissionDate = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
		// 현재 시각을 "HHmmss" 형식으로 변환 (예: 135601)
		String transmissionTime = LocalTime.now().format(DateTimeFormatter.ofPattern("HHmmss"));
		// 20자리 난수
		String randomString = generateUUIDBasedNumber(20);

		// 요청할 API의 URL
		String url = PAYMENT_REQUEST_URL;

		// 요청 헤더 설정
		HttpHeaders headers = new HttpHeaders();
		headers.set("Content-Type", "application/json"); // 요청의 Content-Type을 JSON으로 설정

		// 요청 본문 데이터 설정
		Map<String, Object> requestBody = new HashMap<>();
		Map<String, String> header = new HashMap<>();
		header.put("apiName", "createCreditCardTransaction");
		header.put("transmissionDate", transmissionDate);
		header.put("transmissionTime", transmissionTime);
		header.put("institutionCode", "00100");
		header.put("fintechAppNo", "001");
		header.put("apiServiceCode", "createCreditCardTransaction");
		header.put("institutionTransactionUniqueNo", randomString);
		header.put("apiKey", API_KEY);
		header.put("userKey", ssafyPaymentOrderRequestDto.getUserKey());

		requestBody.put("Header", header);
		requestBody.put("cardNo", ssafyPaymentOrderRequestDto.getCardNo());
		requestBody.put("cvc", ssafyPaymentOrderRequestDto.getCvc());
		requestBody.put("merchantId", restaurantResponseEntity.getBody().getData().getMerchantId());
		requestBody.put("paymentBalance", String.valueOf(totalPrice));

		// HttpEntity에 헤더와 본문 데이터 설정
		HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(requestBody, headers);

		// POST 요청 보내기
		ResponseEntity<SsafyPaymentResponseDto> response = restTemplate.exchange(
			url,
			HttpMethod.POST,
			requestEntity,
			SsafyPaymentResponseDto.class
		);

		// 응답 결과 반환
		return response.getBody();
	}

	/**
	 * 보증금 싸피페이 메소드
	 *
	 * @param ssafyPaymentDepositRequestDto 보증금 결제요청 정보
	 * @return SsafyPaymentResponseDto 결제 완료 정보
	 */
	@Override
	@Transactional
	public SsafyPaymentResponseDto ssafyPay(
		SsafyPaymentDepositRequestDto ssafyPaymentDepositRequestDto, Long userId) {

		// 식당 검증 및 merchantId
		ResponseEntity<ResponseDto<RestaurantMerchantIdDetailInternalResponseDto>> restaurantResponseEntity =
			restaurantServiceClient.getDetailRestaurantMerchantIdById(ssafyPaymentDepositRequestDto.getRestaurantId());
		if (restaurantResponseEntity == null || restaurantResponseEntity.getBody() == null
			|| restaurantResponseEntity.getBody().getData() == null) {
			throw new RestaurantNotFoundException(
				"해당 식당을 찾을 수 없습니다. restaurantId: " + ssafyPaymentDepositRequestDto.getRestaurantId());
		}

		// 유저 결제 비밀번호 검증
		SsafyPaymentPasswordValidateRequestDto ssafyPaymentPasswordValidateRequestDto =
			SsafyPaymentPasswordValidateRequestDto.builder()
				.userId(userId)
				.userPassword(ssafyPaymentDepositRequestDto.getUserPassword())
				.build();
		if (!userServiceClient.validatePaymentPassword(ssafyPaymentPasswordValidateRequestDto)) {
			throw new InvalidUserPasswordException(
				"입력하신 유저 비밀번호가 일치하지 않습니다. 입력한 비밀번호 : " + ssafyPaymentDepositRequestDto.getUserPassword());
		}

		int totalPrice = restaurantResponseEntity.getBody().getData().getDepositPerMember() *
			ssafyPaymentDepositRequestDto.getReservationRegisterRequestDto().getMemberCnt();
		if (ssafyPaymentDepositRequestDto.getPrice() != totalPrice) {
			throw new InvalidPriceException("보증금이 서버 정보와 일치하지 않습니다.");
		}

		// 예약 등록
		ResponseEntity<ResponseDto<ReservationDetailResponseDto>> reservationDetailResponseEntity =
			reservationServiceClient.registerReservation(
				ssafyPaymentDepositRequestDto.getReservationRegisterRequestDto());
		if (reservationDetailResponseEntity == null || reservationDetailResponseEntity.getBody() == null
			|| reservationDetailResponseEntity.getBody().getData() == null) {
			throw new ReservationFailedException("예약에 실패했습니다..");
		}
		ReservationDetailResponseDto reservationDetailResponseDto = reservationDetailResponseEntity.getBody().getData();

		// 오늘 날짜를 "yyyyMMdd" 형식으로 변환 (예: 20240408)
		String transmissionDate = LocalDate.now().format(DateTimeFormatter.ofPattern("yyyyMMdd"));
		// 현재 시각을 "HHmmss" 형식으로 변환 (예: 135601)
		String transmissionTime = LocalTime.now().format(DateTimeFormatter.ofPattern("HHmmss"));
		// 20자리 난수
		String randomString = generateUUIDBasedNumber(20);

		// 요청할 API의 URL
		String url = PAYMENT_REQUEST_URL;

		// 요청 헤더 설정
		HttpHeaders headers = new HttpHeaders();
		headers.set("Content-Type", "application/json"); // 요청의 Content-Type을 JSON으로 설정

		// 요청 본문 데이터 설정
		Map<String, Object> requestBody = new HashMap<>();
		Map<String, String> header = new HashMap<>();
		header.put("apiName", "createCreditCardTransaction");
		header.put("transmissionDate", transmissionDate);
		header.put("transmissionTime", transmissionTime);
		header.put("institutionCode", "00100");
		header.put("fintechAppNo", "001");
		header.put("apiServiceCode", "createCreditCardTransaction");
		header.put("institutionTransactionUniqueNo", randomString);
		header.put("apiKey", API_KEY);
		header.put("userKey", ssafyPaymentDepositRequestDto.getUserKey());

		requestBody.put("Header", header);
		requestBody.put("cardNo", ssafyPaymentDepositRequestDto.getCardNo());
		requestBody.put("cvc", ssafyPaymentDepositRequestDto.getCvc());
		requestBody.put("merchantId", restaurantResponseEntity.getBody().getData().getMerchantId());
		requestBody.put("paymentBalance", String.valueOf(totalPrice));

		// HttpEntity에 헤더와 본문 데이터 설정
		HttpEntity<Map<String, Object>> requestEntity = new HttpEntity<>(requestBody, headers);

		// POST 요청 보내기
		ResponseEntity<SsafyPaymentResponseDto> response = restTemplate.exchange(
			url,
			HttpMethod.POST,
			requestEntity,
			SsafyPaymentResponseDto.class
		);

		System.out.println(response.getStatusCode());
		System.out.println(response.getStatusCode() == HttpStatusCode.valueOf(200));

		if (!response.getBody().getHeader().getResponseCode().equals("H0000")) {
			throw new InvalidPaymentException("SsafyPay 결제 실패" + response.getBody().getHeader().getResponseCode());
		}

		Objects.requireNonNull(response.getBody()).setReservationInfo(reservationDetailResponseDto);

		// 응답 결과 반환
		return response.getBody();
	}

	// 20자리 난수 생성 메소드
	public String generateUUIDBasedNumber(int length) {
		// UUID 생성
		UUID uuid = UUID.randomUUID();

		// UUID의 숫자 부분을 추출하고 숫자만 남긴다.
		String numericUUID = uuid.toString().replaceAll("[^0-9]", "");

		// 만약 UUID에서 나온 숫자가 부족하면 UUID를 다시 생성해서 합칠 수 있습니다.
		while (numericUUID.length() < length) {
			uuid = UUID.randomUUID();
			numericUUID += uuid.toString().replaceAll("[^0-9]", "");
		}

		// 20자리로 자르기
		return numericUUID.substring(0, length);
	}
}