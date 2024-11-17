package com.waterdragon.wannaeat_be_order_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.OrderParticipantDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.ReservationDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.dto.response.ResponseDto;

@FeignClient(name = "reservation-service")
public interface ReservationServiceClient {

	@GetMapping("/internal/reservations/{reservationId}/validate")
	boolean validateReservationByReservationId(@PathVariable(name = "reservationId") Long reservationId);

	@GetMapping("/internal/reservations/{reservationId}")
	ResponseEntity<ResponseDto<ReservationDetailInternalResponseDto>> getDetailReservationById(
		@PathVariable(name = "reservationId") Long reservationId);

	@GetMapping("/internal/reservations/participants/{participantId}")
	ResponseEntity<ResponseDto<OrderParticipantDetailInternalResponseDto>> getDetailOrderParticipantById(
		@PathVariable(name = "participantId") Long participantId);

}
