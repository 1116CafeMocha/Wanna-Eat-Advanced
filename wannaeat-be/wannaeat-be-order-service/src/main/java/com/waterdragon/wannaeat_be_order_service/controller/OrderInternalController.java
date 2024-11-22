package com.waterdragon.wannaeat_be_order_service.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_order_service.client.dto.internal.request.OrderListLockInternalRequestDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.request.OrderPaidCntEditListInternalRequestDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.request.OrderRegisterInternalRequestDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.OrderListResponseDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.OrderDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.OrderListLockInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.domain.Order;
import com.waterdragon.wannaeat_be_order_service.dto.internal.request.list.OrderListByReservationIdInternalRequestDto;
import com.waterdragon.wannaeat_be_order_service.dto.internal.response.detail.OrderDetailMenuInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.dto.response.ResponseDto;
import com.waterdragon.wannaeat_be_order_service.repository.OrderRepository;
import com.waterdragon.wannaeat_be_order_service.service.OrderService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/internal")
public class OrderInternalController {

	private final OrderService orderService;
	private final OrderRepository orderRepository;

	/**
	 * 단건 예약 주문 목록 정보 조회 API
	 * @param reservationId 예약 id
	 * @return 주문 목록 정보
	 */
	@GetMapping("/orders/reservations/{reservationId}")
	ResponseEntity<ResponseDto<List<OrderDetailMenuInternalResponseDto>>> getListOrderDetailByReservationId(
		@PathVariable Long reservationId) {

		List<OrderDetailMenuInternalResponseDto> orderList = new ArrayList<>();
		Optional<List<Order>> orders = orderRepository.findByReservationId(
			reservationId);

		if (orders.isPresent()) {
			for (Order order : orders.get()) {
				orderList.add(
					OrderDetailMenuInternalResponseDto.builder()
						.reservationId(reservationId)
						.orderId(order.getOrderId())
						.menuId(order.getMenuId())
						.totalCnt(order.getTotalCnt())
						.servedCnt(order.getServedCnt())
						.paidCnt(order.getPaidCnt())
						.build()
				);
			}
		}
		ResponseDto<List<OrderDetailMenuInternalResponseDto>> responseDto = ResponseDto.<List<OrderDetailMenuInternalResponseDto>>builder()
			.status(HttpStatus.OK.value())
			.message("예약별 주문 목록 정보")
			.data(orderList)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}


	/**
	 * 예약별 주문 목록 정보 조회 API
	 * @param orderListByReservationIdInternalRequestDto 예약 목록 정보
	 * @return 예약별 주문 목록 정보
	 */
	@PostMapping("/orders/reservations")
	ResponseEntity<ResponseDto<Map<Long, List<OrderDetailMenuInternalResponseDto>>>> getListOrderDetailByReservationIds(
		@RequestBody OrderListByReservationIdInternalRequestDto orderListByReservationIdInternalRequestDto) {

		Map<Long, List<OrderDetailMenuInternalResponseDto>> orderDetailMap = new HashMap<>();
		Optional<List<Order>> orders = orderRepository.findByReservationIdIn(
			orderListByReservationIdInternalRequestDto.getReservationIds());

		if (orders.isPresent()) {
			List<Order> orderList = orders.get();
			for (Order order : orderList) {
				Long reservationId = order.getReservationId();
				OrderDetailMenuInternalResponseDto dto = OrderDetailMenuInternalResponseDto.builder()
					.reservationId(reservationId)
					.orderId(order.getOrderId())
					.menuId(order.getMenuId())
					.totalCnt(order.getTotalCnt())
					.servedCnt(order.getServedCnt())
					.paidCnt(order.getPaidCnt())
					.build();

				orderDetailMap.computeIfAbsent(reservationId, k -> new ArrayList<>()).add(dto);
			}
		}

		ResponseDto<Map<Long, List<OrderDetailMenuInternalResponseDto>>> responseDto = ResponseDto.<Map<Long, List<OrderDetailMenuInternalResponseDto>>>builder()
			.status(HttpStatus.OK.value())
			.message("예약별 주문 목록 정보")
			.data(orderDetailMap)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * orderId로 orderId, totalCnt, paidCnt 불러오기 메서드
	 *
	 * @param orderId
	 * @return
	 */
	@GetMapping("/orders/{orderId}")
	ResponseEntity<ResponseDto<OrderDetailInternalResponseDto>> getDetailOrderById(
		@PathVariable(name = "orderId") Long orderId) {

		OrderDetailInternalResponseDto orderDetailInternalResponseDto =
			orderService.getDetailOrderById(orderId);

		ResponseDto<OrderDetailInternalResponseDto> responseDto = ResponseDto.<OrderDetailInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("주문이 성공적으로 조회되었습니다.")
			.data(orderDetailInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * orderIds 배열에 해당하는 orderId, totalCnt, paidCnt 배열 가져오기 (비관적 쓰기 락 적용)
	 *
	 * @param orderListLockInternalRequestDto
	 * @return
	 */
	@PostMapping("/orders/lock")
	ResponseEntity<ResponseDto<OrderListLockInternalResponseDto>> getListLockOrderByIds(
		@Valid @RequestBody OrderListLockInternalRequestDto orderListLockInternalRequestDto) {

		OrderListLockInternalResponseDto orderListLockInternalResponseDto =
			orderService.getListLockOrderByIds(orderListLockInternalRequestDto);

		ResponseDto<OrderListLockInternalResponseDto> responseDto = ResponseDto.<OrderListLockInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("주문들이 비관적으로 성공적으로 조회되었습니다.")
			.data(orderListLockInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 결제 수량에 따라 주문 수량 업데이트 API
	 *
	 * @param orderPaidCntEditListInternalRequestDto
	 * @return
	 */
	@PostMapping("/orders/edit-paidcnt")
	public boolean editOrderPaidCnt(
		@Valid @RequestBody OrderPaidCntEditListInternalRequestDto orderPaidCntEditListInternalRequestDto) {

		return orderService.editOrderPaidCnt(orderPaidCntEditListInternalRequestDto);
	}

	/**
	 * 예약 id에 해당하는 예약의 모든 주문서 목록 가져오기 API
	 *
	 * @param reservationId
	 * @return
	 */
	@GetMapping("/orders/reservation-ids/{reservationId}")
	ResponseEntity<ResponseDto<OrderListResponseDto>> getListOrderBillByReservationId(
		@PathVariable(name = "reservationId") Long reservationId) {

		OrderListResponseDto orderListResponseDto =
			orderService.getListOrderBillByReservationId(reservationId);

		ResponseDto<OrderListResponseDto> responseDto = ResponseDto.<OrderListResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("해당 예약의 주문들이 성공적으로 조회되었습니다.")
			.data(orderListResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);

	}

	/**
	 * 주문 넣기 (장바구니 -> 주문)
	 *
	 * @param orderRegisterInternalRequestDto
	 * @return
	 */
	@PostMapping("/orders/register")
	boolean registerOrder(@Valid @RequestBody OrderRegisterInternalRequestDto orderRegisterInternalRequestDto) {

		System.out.println("reservationId" + orderRegisterInternalRequestDto.getReservationId());
		System.out.println("reservationParticipantId" + orderRegisterInternalRequestDto.getReservationParticipantId());
		System.out.println("menuId " + orderRegisterInternalRequestDto.getMenuId());
		System.out.println("menuCnt" + orderRegisterInternalRequestDto.getTotalCnt());


		Optional<Order> existingOrderOpt = orderRepository.findByReservationIdAndReservationParticipantIdAndMenuId(
			orderRegisterInternalRequestDto.getReservationId(),
			orderRegisterInternalRequestDto.getReservationParticipantId(),
			orderRegisterInternalRequestDto.getMenuId()
		);

		Order order = null;
		if (existingOrderOpt.isPresent()) {
			order = existingOrderOpt.get();
			order.updateTotalCnt(orderRegisterInternalRequestDto.getTotalCnt());
		} else {
			// 주문이 없다면 새로 생성
			order = Order.builder()
				.reservationId(orderRegisterInternalRequestDto.getReservationId())
				.menuId(orderRegisterInternalRequestDto.getMenuId())
				.reservationParticipantId(orderRegisterInternalRequestDto.getReservationParticipantId())
				.totalCnt(orderRegisterInternalRequestDto.getTotalCnt())
				.prepareRequestCnt(orderRegisterInternalRequestDto.isPrepareRequest() ? orderRegisterInternalRequestDto.getTotalCnt() : 0)
				.servedCnt(0)
				.paidCnt(0)
				.build();
		}

		// 주문 저장
		orderRepository.save(order);

		return true;
	}

	/**
	 * 미결제 주문 여부 검증 API
	 *
	 * @param reservationId 예약 id
	 * @return
	 */
	@GetMapping("/orders/reservations/{reservationId}/validate")
	public boolean validateIncompleteOrder(@PathVariable Long reservationId) {

		List<Order> orders = orderRepository.findIncompleteOrdersByReservation(reservationId);
		return orders.isEmpty();

	}



}
