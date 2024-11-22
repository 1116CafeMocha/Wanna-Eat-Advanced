package com.waterdragon.wannaeat_be_socket_service_1.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.request.OrderRegisterInternalRequestDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.OrderListResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.global.response.ResponseDto;

import jakarta.validation.Valid;

@FeignClient(name = "order-service")
public interface OrderServiceClient {

	@GetMapping("/internal/orders/reservation-ids/{reservationId}")
	ResponseEntity<ResponseDto<OrderListResponseDto>> getListOrderBillByReservationId(
		@PathVariable(name = "reservationId") Long reservationId);

	@PostMapping("/internal/orders/register")
	boolean registerOrder(@Valid @RequestBody OrderRegisterInternalRequestDto orderRegisterInternalRequestDto);
}
