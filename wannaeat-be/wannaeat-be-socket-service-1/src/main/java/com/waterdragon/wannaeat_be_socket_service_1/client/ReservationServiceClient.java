package com.waterdragon.wannaeat_be_socket_service_1.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.OrderParticipantDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.ReservationIdDetailLockInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.ReservationReservationParticipantInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.ReservationIdDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.ReservationShareDataDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.global.response.ResponseDto;

@FeignClient(name = "reservation-service")
public interface ReservationServiceClient {

	@GetMapping("/internal/reservations/{reservationUrl}/participant/{participantId}")
	ResponseEntity<ResponseDto<ReservationReservationParticipantInternalResponseDto>> getDetailReservationReservationParticipantByUrlId(
		@PathVariable(name = "reservationUrl") String reservationUrl,
		@PathVariable(name = "participantId") Long participantId);

	@GetMapping("/internal/reservations/{reservationUrl}/reservation-id")
	ResponseEntity<ResponseDto<ReservationIdDetailInternalResponseDto>> getDetailReservationIdByUrl(
		@PathVariable(name = "reservationUrl") String reservationUrl);

	@GetMapping("/internal/reservations/participants/{participantId}")
	ResponseEntity<ResponseDto<OrderParticipantDetailInternalResponseDto>> getDetailOrderParticipantById(
		@PathVariable(name = "participantId") Long participantId);

	@GetMapping("/internal/reservations/{reservationUrl}/share-data")
	ResponseEntity<ResponseDto<ReservationShareDataDetailInternalResponseDto>> getDetailReservationShareDataByUrl(
		@PathVariable(name = "reservationUrl") String reservationUrl);

	@GetMapping("/internal/reservations/{reservationUrl}/reservation-id/lock")
	ResponseEntity<ResponseDto<ReservationIdDetailLockInternalResponseDto>> getDetailReservationIdLockByUrl(
		@PathVariable(name = "reservationUrl") String reservationUrl);
}
