package com.waterdragon.wannaeat_be_payment_service.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.waterdragon.wannaeat_be_payment_service.client.OrderServiceClient;
import com.waterdragon.wannaeat_be_payment_service.client.ReservationServiceClient;
import com.waterdragon.wannaeat_be_payment_service.client.RestaurantServiceClient;
import com.waterdragon.wannaeat_be_payment_service.client.dto.request.MenuNameMapInternalRequestDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.request.OrderListLockInternalRequestDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.request.OrderPaidCntEditInternalRequestDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.request.OrderPaidCntEditListInternalRequestDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.MenuDetailIdPriceRestaurantNameInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.MenuNameMapInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.OrderDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.OrderDetailLockInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.OrderListLockInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.RestaurantDetailDepositNameInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.InvalidOrderUpdateException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.InvalidPriceException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.MenuCountRequestMoreThanUnpaidException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.MenuNameMapNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.MenuNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.OrderListNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.ReservationNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.RestaurantNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.dto.request.KakaoPaymentDepositRequestDto;
import com.waterdragon.wannaeat_be_payment_service.dto.request.KakaoPaymentOrderRequestDto;
import com.waterdragon.wannaeat_be_payment_service.dto.request.PaymentMenuRequestDto;
import com.waterdragon.wannaeat_be_payment_service.dto.response.KakaoPaymentApproveResponseDto;
import com.waterdragon.wannaeat_be_payment_service.dto.response.KakaoPaymentReadyResponseDto;
import com.waterdragon.wannaeat_be_payment_service.dto.response.ResponseDto;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class KakaoPaymentServiceImpl implements KakaoPaymentService {

	@Value("${kakaopay.secret-key}")
	private String SECRET_KEY;

	@Value("${redirectURL}")
	private String REDIRECT_URL;

	@Value("${kakaopay.order-redirect-path}")
	private String ORDER_REDIRECT_PATH;

	@Value("${kakaopay.deposit-redirect-path}")
	private String DEPOSIT_REDIRECT_PATH;

	private final ReservationServiceClient reservationServiceClient;
	private final OrderServiceClient orderServiceClient;
	private final RestaurantServiceClient restaurantServiceClient;

	/**
	 * 음식비 카카오페이 최초 요청 및 결제창 연결 메소드
	 *
	 * @param kakaoPaymentOrderRequestDto 카카오페이 메뉴 결제 요청 정보
	 * @return KakaoPaymentReadyResponseDto 결제 고유번호 및 redirect 주소
	 */
	@Override
	public KakaoPaymentReadyResponseDto kakaoPayReady(KakaoPaymentOrderRequestDto kakaoPaymentOrderRequestDto,
		String paymentId) {

		// 예약 url 검증
		String reservationUrl = kakaoPaymentOrderRequestDto.getReservationUrl();
		if (!reservationServiceClient.validateReservationByReservationURL(reservationUrl)) {
			throw new ReservationNotFoundException("해당 예약은 존재하지 않습니다. reservationUrl : " + reservationUrl);
		}

		// 결제 금액 계산
		int totalPrice = 0;
		List<PaymentMenuRequestDto> menuItems = kakaoPaymentOrderRequestDto.getPaymentMenuRequestDtos();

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

		log.info("totalPrice : " + totalPrice);

		Map<String, String> parameters = new HashMap<>();
		parameters.put("cid", "TC0ONETIME");                                    // 가맹점 코드(테스트용)
		parameters.put("partner_order_id", paymentId);                       // 주문번호 (paymentId)
		parameters.put("partner_user_id", "roommake");                          // 회원 아이디
		parameters.put("item_name", "머물래?(" + restaurantName + " 결제)");        // 상품명
		parameters.put("quantity", "1");                                        // 상품 수량
		parameters.put("total_amount", String.valueOf(totalPrice));             // 상품 총액
		parameters.put("tax_free_amount", "0");                                 // 상품 비과세 금액
		parameters.put("approval_url",
			REDIRECT_URL + ORDER_REDIRECT_PATH + "/" + kakaoPaymentOrderRequestDto.getReservationUrl() + "?payment_id="
				+ paymentId
				+ "&type=menu" + "&status=success"); // 결제 성공 시 URL
		parameters.put("cancel_url", REDIRECT_URL + ORDER_REDIRECT_PATH + "?status=cancel");      // 결제 취소 시 URL
		parameters.put("fail_url", REDIRECT_URL + ORDER_REDIRECT_PATH + "?status=fail");          // 결제 실패 시 URL

		// HttpEntity : HTTP 요청 또는 응답에 해당하는 Http Header와 Http Body를 포함하는 클래스
		HttpEntity<Map<String, String>> requestEntity = new HttpEntity<>(parameters, this.getHeaders());

		// RestTemplate
		// Rest 방식 API를 호출할 수 있는 Spring 내장 클래스
		RestTemplate template = new RestTemplate();
		String url = "https://open-api.kakaopay.com/online/v1/payment/ready";
		ResponseEntity<KakaoPaymentReadyResponseDto> responseEntity = template.postForEntity(url, requestEntity,
			KakaoPaymentReadyResponseDto.class);

		return responseEntity.getBody();

	}

	/**
	 * 보증금 카카오페이 최초 요청 및 결제창 연결 메소드
	 *
	 * @param kakaoPaymentDepositRequestDto 카카오페이 보증금 결제 요청 정보
	 * @return KakaoPaymentReadyResponseDto 결제 고유번호 및 redirect 주소
	 */
	@Override
	public KakaoPaymentReadyResponseDto kakaoPayReady(KakaoPaymentDepositRequestDto kakaoPaymentDepositRequestDto,
		String paymentId) {

		ResponseEntity<ResponseDto<RestaurantDetailDepositNameInternalResponseDto>> restaurantDepositNameResponseEntity =
			restaurantServiceClient.getDetailDepositNameById(kakaoPaymentDepositRequestDto.getRestaurantId());
		if (restaurantDepositNameResponseEntity == null || restaurantDepositNameResponseEntity.getBody() == null
			|| restaurantDepositNameResponseEntity.getBody().getData() == null) {
			throw new RestaurantNotFoundException(
				"해당 식당을 찾을 수 없습니다. restaurantId: " + kakaoPaymentDepositRequestDto.getRestaurantId());
		}
		RestaurantDetailDepositNameInternalResponseDto restaurantDetailDepositNameInternalResponseDto = restaurantDepositNameResponseEntity.getBody()
			.getData();

		int totalPrice =
			restaurantDetailDepositNameInternalResponseDto.getDepositPerMember()
				* kakaoPaymentDepositRequestDto.getReservationRegisterRequestDto()
				.getMemberCnt();
		if (kakaoPaymentDepositRequestDto.getPrice() != totalPrice) {
			throw new InvalidPriceException("보증금이 서버 정보와 일치하지 않습니다.");
		}

		Map<String, String> parameters = new HashMap<>();
		parameters.put("cid", "TC0ONETIME");                                    // 가맹점 코드(테스트용)
		parameters.put("partner_order_id", paymentId);                       // 주문번호 (paymentId)
		parameters.put("partner_user_id", "roommake");                          // 회원 아이디
		parameters.put("item_name",
			"머물래?(" + restaurantDetailDepositNameInternalResponseDto.getRestaurantName() + " 예약)");        // 상품명
		parameters.put("quantity", "1");                                        // 상품 수량
		parameters.put("total_amount", String.valueOf(totalPrice));             // 상품 총액
		parameters.put("tax_free_amount", "0");                                 // 상품 비과세 금액
		parameters.put("approval_url",
			REDIRECT_URL + DEPOSIT_REDIRECT_PATH + "?payment_id=" + paymentId
				+ "&type=deposit" + "&status=success"); // 결제 성공 시 URL
		parameters.put("cancel_url", REDIRECT_URL + DEPOSIT_REDIRECT_PATH + "?status=cancel");      // 결제 취소 시 URL
		parameters.put("fail_url", REDIRECT_URL + DEPOSIT_REDIRECT_PATH + "?status=fail");          // 결제 실패 시 URL

		// HttpEntity : HTTP 요청 또는 응답에 해당하는 Http Header와 Http Body를 포함하는 클래스
		HttpEntity<Map<String, String>> requestEntity = new HttpEntity<>(parameters, this.getHeaders());

		// RestTemplate
		// Rest 방식 API를 호출할 수 있는 Spring 내장 클래스
		RestTemplate template = new RestTemplate();
		String url = "https://open-api.kakaopay.com/online/v1/payment/ready";
		ResponseEntity<KakaoPaymentReadyResponseDto> responseEntity = template.postForEntity(url, requestEntity,
			KakaoPaymentReadyResponseDto.class);

		return responseEntity.getBody();

	}

	/**
	 * 카카오페이 승인 요청 전 메뉴 유효성 검증 메소드
	 *
	 * @param kakaoPaymentOrderRequestDto 결제 메뉴 요청 정보
	 */
	@Override
	public void menuPaymentValidCheck(KakaoPaymentOrderRequestDto kakaoPaymentOrderRequestDto) {

		// 우선 결제 요청에 대한 모든 orderIds 추출
		List<Long> orderIds = kakaoPaymentOrderRequestDto.getPaymentMenuRequestDtos().stream()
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
		Set<Long> menuIds = kakaoPaymentOrderRequestDto.getPaymentMenuRequestDtos().stream()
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

		for (PaymentMenuRequestDto menuRequestDto : kakaoPaymentOrderRequestDto.getPaymentMenuRequestDtos()) {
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
	}

	/**
	 * 카카오페이 결제 승인 메소드
	 *
	 * @param tid 카카오페이측 결제 고유번호
	 * @param pgToken pgToken
	 * @param paymentId 우리 서버측 결제 고유번호
	 * @return 결제 승인 정보
	 */
	@Override
	public KakaoPaymentApproveResponseDto kakaoPayApprove(String tid, String pgToken, String paymentId) {
		Map<String, String> parameters = new HashMap<>();
		parameters.put("cid", "TC0ONETIME");              // 가맹점 코드(테스트용)
		parameters.put("tid", tid);                       // 결제 고유번호
		parameters.put("partner_order_id", paymentId);    // 주문번호
		parameters.put("partner_user_id", "roommake");    // 회원 아이디
		parameters.put("pg_token", pgToken);              // 결제승인 요청을 인증하는 토큰

		HttpEntity<Map<String, String>> requestEntity = new HttpEntity<>(parameters, this.getHeaders());

		RestTemplate template = new RestTemplate();
		String url = "https://open-api.kakaopay.com/online/v1/payment/approve";

		return template.postForObject(url, requestEntity, KakaoPaymentApproveResponseDto.class);
	}

	// 카카오페이 요청 시 필요한 헤더값 설정 메소드
	public HttpHeaders getHeaders() {
		HttpHeaders headers = new HttpHeaders();
		headers.set("Authorization", "SECRET_KEY " + SECRET_KEY);
		headers.set("Content-type", "application/json");

		return headers;
	}
}
