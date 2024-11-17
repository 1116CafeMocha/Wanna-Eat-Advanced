package com.waterdragon.wannaeat_be_socket_service_1.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.request.OrderRegisterInternalRequestDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.OrderBillListInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.global.response.ResponseDto;

@FeignClient(name = "order-service")
public interface OrderServiceClient {

	@GetMapping("/internal/orders/reservation-ids/{reservationId}")
	ResponseEntity<ResponseDto<OrderBillListInternalResponseDto>> getListOrderBillByReservationId(
		@PathVariable(name = "reservationId") Long reservationId);

	@PostMapping("/internal/orders/register")
	boolean registerOrder(OrderRegisterInternalRequestDto orderRegisterInternalRequestDto);
}
