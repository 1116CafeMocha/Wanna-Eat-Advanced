package com.waterdragon.wannaeat_be_order_service.service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.stream.Collectors;
import java.util.stream.IntStream;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.waterdragon.wannaeat_be_order_service.client.ReservationServiceClient;
import com.waterdragon.wannaeat_be_order_service.client.RestaurantServiceClient;
import com.waterdragon.wannaeat_be_order_service.client.UserServiceClient;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.request.OrderListLockInternalRequestDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.request.OrderPaidCntEditInternalRequestDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.request.OrderPaidCntEditListInternalRequestDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.MenuDetailNameInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.OrderBillDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.OrderBillListInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.OrderDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.OrderDetailLockInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.OrderListLockInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.OrderMenuDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.OrderParticipantDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.ReservationDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.UserDetailIdNameInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.domain.Order;
import com.waterdragon.wannaeat_be_order_service.dto.request.OrderServeRequestDto;
import com.waterdragon.wannaeat_be_order_service.dto.response.ManagerReservationDetailResponseDto;
import com.waterdragon.wannaeat_be_order_service.dto.response.OrderServeResponseDto;
import com.waterdragon.wannaeat_be_order_service.dto.response.ReservationMenuResponseDto;
import com.waterdragon.wannaeat_be_order_service.dto.response.ResponseDto;
import com.waterdragon.wannaeat_be_order_service.exception.error.MenuNameNotFoundException;
import com.waterdragon.wannaeat_be_order_service.exception.error.OrderAlreadyServedException;
import com.waterdragon.wannaeat_be_order_service.exception.error.OrderNotFoundException;
import com.waterdragon.wannaeat_be_order_service.exception.error.ReservationNotFoundException;
import com.waterdragon.wannaeat_be_order_service.exception.error.UserNameNotFoundException;
import com.waterdragon.wannaeat_be_order_service.repository.OrderRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class OrderServiceImpl implements OrderService {

	private final ReservationServiceClient reservationServiceClient;

	private final OrderRepository orderRepository;
	private final RestaurantServiceClient restaurantServiceClient;
	private final UserServiceClient userServiceClient;

	/**
	 * 사업자용 서빙 메서드
	 *
	 * @param orderServeRequestDto 주문 ID 리스트가 담긴 요청 DTO
	 * @return OrderServeResponseDto 서빙 처리 결과
	 */
	@Override
	public OrderServeResponseDto serveOrder(Long reservationId, OrderServeRequestDto orderServeRequestDto) {

		// AtomicBoolean을 사용하여 결제 상태를 트래킹
		AtomicBoolean allPaymentsCompleted = new AtomicBoolean(true);

		// 주문 ID 리스트를 Long 타입으로 변환
		List<Long> orderIdList = orderServeRequestDto.getOrderIdList().stream()
			.map(Long::valueOf)
			.collect(Collectors.toList());

		// 각 주문에 대해 서빙 처리
		orderIdList.forEach(orderId -> {
			Order order = orderRepository.findById(orderId)
				.orElseThrow(() -> new OrderNotFoundException("주문이 존재하지 않습니다. 주문 Id : " + orderId));
			int servedCnt = order.getServedCnt();
			int totalCnt = order.getTotalCnt();

			// 서빙할 수 있는 주문인지 확인
			if (servedCnt < totalCnt) {
				// plusServedCnt 메서드 호출하여 서빙 처리
				order.plusServedCnt();

				// 주문 업데이트
				orderRepository.save(order);
			} else {
				throw new OrderAlreadyServedException("서빙이 완료 된 주문입니다. 주문 Id : " + orderId);
			}
		});

		// 예약 정보 조회
		if (!reservationServiceClient.validateReservationByReservationId(reservationId)) {
			throw new ReservationNotFoundException("존재하지 않는 예약입니다. reservationId : " + reservationId);
		}

		// 주문 리스트 조회
		List<Order> orderList = orderRepository.findAllByReservationId(reservationId);

		// 주문 리스트를 메뉴 이름으로 그룹화하여 합침
		Map<String, ReservationMenuResponseDto> menuMap = new HashMap<>();

		orderList.forEach(order -> {
			ResponseEntity<ResponseDto<MenuDetailNameInternalResponseDto>> responseEntity =
				restaurantServiceClient.getMenuNameByMenuId(order.getMenuId());

			if (responseEntity == null || responseEntity.getBody() == null
				|| responseEntity.getBody().getData() == null) {
				throw new MenuNameNotFoundException("해당 메뉴 이름을 찾을 수 없습니다. menuId: " + order.getMenuId());
			}
			String menuName = responseEntity.getBody().getData().getMenuName();

			List<Integer> orderIdListAll = IntStream.range(0, order.getTotalCnt() - order.getServedCnt())
				.mapToObj(i -> order.getOrderId().intValue())
				.collect(Collectors.toList());

			// 서빙되지 않은 수량 계산: totalCnt - servedCnt
			int notServedCnt = order.getTotalCnt() - order.getServedCnt();

			// 결제 상태 확인 (모든 주문의 paidCnt가 totalCnt와 같지 않으면 결제 미완료로 판단)
			if (order.getPaidCnt() < order.getTotalCnt()) {
				allPaymentsCompleted.set(false);  // AtomicBoolean을 사용하여 값 설정
			}

			if (menuMap.containsKey(menuName)) {
				// 기존 메뉴에 데이터 추가
				ReservationMenuResponseDto existingDto = menuMap.get(menuName);
				existingDto.setNotServedCnt(existingDto.getNotServedCnt() + notServedCnt);
				existingDto.setServedCnt(existingDto.getServedCnt() + order.getServedCnt());
				existingDto.getOrderIdList().addAll(orderIdListAll);
			} else {
				// 새로운 메뉴 추가
				ReservationMenuResponseDto newDto = ReservationMenuResponseDto.builder()
					.menuName(menuName)
					.notServedCnt(notServedCnt) // 서빙되지 않은 수량
					.servedCnt(order.getServedCnt()) // 서빙된 수량
					.orderIdList(orderIdListAll)
					.build();
				menuMap.put(menuName, newDto);
			}
		});

		return OrderServeResponseDto.builder()
			.allPaymentsCompleted(allPaymentsCompleted.get()) // AtomicBoolean의 값을 boolean으로 전달
			.reservationMenuList(new ArrayList<>(menuMap.values())) // 메뉴 리스트
			.build();

	}

	/**
	 * 사업자용 예약 상세조회
	 *
	 * @param reservationId 예약 ID
	 * @return ManagerReservationDetailResponseDto 예약 상세 정보
	 */
	@Override
	public ManagerReservationDetailResponseDto getReservationListByManager(Long reservationId) {

		// AtomicBoolean을 사용하여 람다 내에서 값 변경 가능
		AtomicBoolean allPaymentsCompleted = new AtomicBoolean(true);

		// 예약 정보 조회
		if (!reservationServiceClient.validateReservationByReservationId(reservationId)) {
			throw new ReservationNotFoundException("존재하지 않는 예약입니다. reservationId : " + reservationId);
		}

		// 주문 리스트 조회
		List<Order> orderList = orderRepository.findAllByReservationId(reservationId);

		// 주문 리스트를 메뉴 이름으로 그룹화하여 합침
		Map<String, ReservationMenuResponseDto> menuMap = new HashMap<>();

		orderList.forEach(order -> {
			ResponseEntity<ResponseDto<MenuDetailNameInternalResponseDto>> responseEntity =
				restaurantServiceClient.getMenuNameByMenuId(order.getMenuId());

			if (responseEntity == null || responseEntity.getBody() == null
				|| responseEntity.getBody().getData() == null) {
				throw new MenuNameNotFoundException("해당 메뉴 이름을 찾을 수 없습니다. menuId: " + order.getMenuId());
			}
			String menuName = responseEntity.getBody().getData().getMenuName();

			List<Integer> orderIdList = IntStream.range(0, order.getTotalCnt() - order.getServedCnt())
				.mapToObj(i -> order.getOrderId().intValue())
				.collect(Collectors.toList());

			// 서빙되지 않은 수량 계산: totalCnt - servedCnt
			int notServedCnt = order.getTotalCnt() - order.getServedCnt();

			// 결제 상태 확인 (모든 주문의 paidCnt가 totalCnt와 같지 않으면 결제 미완료로 판단)
			if (order.getPaidCnt() < order.getTotalCnt()) {
				allPaymentsCompleted.set(false);  // AtomicBoolean을 사용하여 값 설정
			}

			if (menuMap.containsKey(menuName)) {
				// 기존 메뉴에 데이터 추가
				ReservationMenuResponseDto existingDto = menuMap.get(menuName);
				existingDto.setNotServedCnt(existingDto.getNotServedCnt() + notServedCnt);
				existingDto.setServedCnt(existingDto.getServedCnt() + order.getServedCnt());
				existingDto.getOrderIdList().addAll(orderIdList);
			} else {
				// 새로운 메뉴 추가
				ReservationMenuResponseDto newDto = ReservationMenuResponseDto.builder()
					.menuName(menuName)
					.notServedCnt(notServedCnt) // 서빙되지 않은 수량
					.servedCnt(order.getServedCnt()) // 서빙된 수량
					.orderIdList(orderIdList)
					.build();
				menuMap.put(menuName, newDto);
			}
		});

		ResponseEntity<ResponseDto<ReservationDetailInternalResponseDto>> responseEntity =
			reservationServiceClient.getDetailReservationById(reservationId);
		if (responseEntity == null || responseEntity.getBody() == null || responseEntity.getBody().getData() == null) {
			throw new ReservationNotFoundException("해당 예약을 찾을 수 없습니다. reservationId: " + reservationId);
		}

		ReservationDetailInternalResponseDto dto = responseEntity.getBody().getData();

		// 테이블 번호 리스트 추출 (Integer 타입으로 처리)
		List<Integer> tableList = dto.getTableIds();

		ResponseEntity<ResponseDto<UserDetailIdNameInternalResponseDto>> userNameResponseEntity =
			userServiceClient.getUserNameByUserId(dto.getUserId());
		if (userNameResponseEntity == null || userNameResponseEntity.getBody() == null
			|| userNameResponseEntity.getBody().getData() == null) {
			throw new UserNameNotFoundException("해당 유저 id의 이름을 찾을 수 없습니다." + dto.getUserId());
		}

		// ManagerReservationDetailResponseDto 생성 및 반환
		return ManagerReservationDetailResponseDto.builder()
			.reservationDate(dto.getReservationDate().toString()) // 예약 날짜
			.reservationStartTime(dto.getStartTime().toString()) // 시작 시간
			.reservationEndTime(dto.getEndTime().toString()) // 종료 시간
			.memberCnt(dto.getMemberCnt()) // 인원 수
			.memberName(userNameResponseEntity.getBody().getData().getNickname()) // 예약자 이름
			.allPaymentsCompleted(allPaymentsCompleted.get()) // AtomicBoolean의 값을 boolean으로 전달
			.tableList(tableList) // 테이블 리스트 (List<Integer>)
			.reservationMenuList(new ArrayList<>(menuMap.values())) // 메뉴 리스트
			.build();
	}

	/**
	 * 주문 id로 Order 찾기 메서드
	 * 
	 * @param orderId
	 * @return
	 */
	@Override
	public OrderDetailInternalResponseDto getDetailOrderById(Long orderId) {
		Order order = orderRepository.findByOrderId(orderId)
			.orElse(null);

		if (order == null) return null;

		return OrderDetailInternalResponseDto.builder()
			.orderId(order.getOrderId())
			.totalCnt(order.getTotalCnt())
			.paidCnt(order.getPaidCnt())
			.build();
	}

	/**
	 * 주문 id 배열로 비관적 쓰기 락을 적용한 주문 정보들 불러오기 메서드
	 * 
	 * @param orderListLockInternalRequestDto
	 * @return
	 */
	@Transactional
	@Override
	public OrderListLockInternalResponseDto getListLockOrderByIds(
		OrderListLockInternalRequestDto orderListLockInternalRequestDto) {

		List<Order> orders = orderRepository.findByOrderIdsWithLock(orderListLockInternalRequestDto.getOrderIds());

		List<OrderDetailLockInternalResponseDto> orderDetailLockInternalResponseDtos = orders.stream()
			.map(order -> OrderDetailLockInternalResponseDto.builder()
				.orderId(order.getOrderId())
				.totalCnt(order.getTotalCnt())
				.paidCnt(order.getPaidCnt())
				.menuId(order.getMenuId())
				.build())
			.collect(Collectors.toList());

		return OrderListLockInternalResponseDto.builder()
			.orderDetailLockInternalResponseDtos(orderDetailLockInternalResponseDtos)
			.build();
	}

	/**
	 * 결제 요청에 대한 주문 항목들 paidCnt 업데이트 메서드
	 * 
	 * @param orderPaidCntEditListInternalRequestDto
	 * @return
	 */
	@Override
	@Transactional
	public boolean editOrderPaidCnt(OrderPaidCntEditListInternalRequestDto orderPaidCntEditListInternalRequestDto) {
		List<OrderPaidCntEditInternalRequestDto> orderPaidCntEditInternalRequestDtos =
			orderPaidCntEditListInternalRequestDto.getOrderPaidCntEditInternalRequestDtos();

		for (OrderPaidCntEditInternalRequestDto dto : orderPaidCntEditInternalRequestDtos) {
			Order order = orderRepository.findByOrderId(dto.getOrderId())
				.orElse(null);
			if (order == null) return false;

			// 혹시나 결제된 수량이 남은 미결제 수량보다 적거나 같은지 확인 (Controller에서 1차적으로 결제 전에 막긴 하지만)
			if (dto.getPaidMenuCnt() > order.getTotalCnt() - order.getPaidCnt()) {
				return false;
			}

			order.updatePaidCnt(dto.getPaidMenuCnt());
			orderRepository.save(order);
		}

		return true;
	}

	/**
	 * 예약 id에 해당하는 예약의 주문서 목록 가져오기 메서드
	 * 
	 * @param reservationId
	 * @return
	 */
	@Override
	public OrderBillListInternalResponseDto getListOrderBillByReservationId(Long reservationId) {

		List<Order> orders = orderRepository.findAllByReservationId(reservationId);
		List<OrderBillDetailInternalResponseDto> orderBillDetailInternalResponseDtos = new ArrayList<>();

		for (Order order : orders) {
			ResponseEntity<ResponseDto<OrderParticipantDetailInternalResponseDto>> orderParticipantResponseEntity =
				reservationServiceClient.getDetailOrderParticipantById(order.getReservationParticipantId());
			if (orderParticipantResponseEntity == null || orderParticipantResponseEntity.getBody() == null
			|| orderParticipantResponseEntity.getBody().getData() == null) {
				return null;
			}

			ResponseEntity<ResponseDto<OrderMenuDetailInternalResponseDto>> orderMenuResponseEntity =
				restaurantServiceClient.getDetailOrderMenuById(order.getMenuId());
			if (orderMenuResponseEntity == null || orderMenuResponseEntity.getBody() == null
				|| orderMenuResponseEntity.getBody().getData() == null) {
				return null;
			}

			OrderBillDetailInternalResponseDto orderBillDetailInternalResponseDto = OrderBillDetailInternalResponseDto.builder()
				.orderId(order.getOrderId())
				.reservationId(order.getReservationId())
				.menuId(order.getMenuId())
				.menuName(orderMenuResponseEntity.getBody().getData().getName())
				.menuPrice(orderMenuResponseEntity.getBody().getData().getPrice())
				.menuImage(orderMenuResponseEntity.getBody().getData().getImage())
				.reservationParticipantId(order.getReservationParticipantId())
				.reservationParticipantNickname(orderParticipantResponseEntity.getBody().getData().getReservationParticipantNickname())
				.totalCnt(order.getTotalCnt())
				.paidCnt(order.getPaidCnt())
				.build();

			orderBillDetailInternalResponseDtos.add(orderBillDetailInternalResponseDto);

		}

		return OrderBillListInternalResponseDto.builder()
			.orderBillDetailInternalResponseDtos(orderBillDetailInternalResponseDtos)
			.build();
	}

}