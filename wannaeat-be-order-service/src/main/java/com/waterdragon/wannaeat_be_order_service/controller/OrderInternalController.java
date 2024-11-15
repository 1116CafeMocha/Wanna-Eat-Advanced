package com.waterdragon.wannaeat_be_order_service.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_order_service.domain.Order;
import com.waterdragon.wannaeat_be_order_service.dto.internal.request.list.OrderListByReservationIdInternalRequestDto;
import com.waterdragon.wannaeat_be_order_service.dto.internal.response.detail.OrderDetailMenuInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.dto.response.ResponseDto;
import com.waterdragon.wannaeat_be_order_service.repository.OrderRepository;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/internal")
public class OrderInternalController {

	private final OrderRepository orderRepository;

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

}
