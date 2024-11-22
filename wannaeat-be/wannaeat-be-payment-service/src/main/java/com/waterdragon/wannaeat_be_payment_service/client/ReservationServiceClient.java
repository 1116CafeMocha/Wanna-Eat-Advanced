package com.waterdragon.wannaeat_be_payment_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.waterdragon.wannaeat_be_payment_service.client.dto.request.ReservationRegisterRequestDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.ReservationDetailResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.ReservationIdRestaurantIdDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.dto.response.ResponseDto;

import jakarta.validation.Valid;

@FeignClient(name = "reservation-service")
public interface ReservationServiceClient {

	@GetMapping("/internal/reservations/{reservationUrl}/url-validate")
	boolean validateReservationByReservationURL(@PathVariable(name = "reservationUrl") String reservationUrl);

	@PostMapping("/internal/reservations/register")
	ResponseEntity<ResponseDto<ReservationDetailResponseDto>> registerReservation(
		@Valid @RequestBody ReservationRegisterRequestDto reservationRegisterRequestDto);

	@GetMapping("/internal/reservations/{reservationUrl}/restaurant-id")
	ResponseEntity<ResponseDto<ReservationIdRestaurantIdDetailInternalResponseDto>> getDetailRestaurantIdByUrl(
		@PathVariable(name = "reservationUrl") String reservationUrl);
}
