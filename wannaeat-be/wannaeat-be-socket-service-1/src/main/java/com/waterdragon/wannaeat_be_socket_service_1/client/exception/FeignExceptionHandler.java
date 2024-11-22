package com.waterdragon.wannaeat_be_socket_service_1.client.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.waterdragon.wannaeat_be_socket_service_1.client.exception.error.ReservationNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.client.exception.error.ReservationParticipantNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.client.exception.error.RestaurantNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.global.response.ErrorResponseDto;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestControllerAdvice
public class FeignExceptionHandler {

	// 예약 존재 안함
	@ExceptionHandler(ReservationNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleReservationNotFoundException(
		ReservationNotFoundException ex) {
		log.error("Reservation Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Reservation Not Found Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 예약 참가자 존재 안함
	@ExceptionHandler(ReservationParticipantNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleReservationParticipantNotFoundException(
		ReservationParticipantNotFoundException ex) {
		log.error("Reservation Participant Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Reservation Participant Not Found Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 식당 존재 안함
	@ExceptionHandler(RestaurantNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleRestaurantNotFoundException(
		RestaurantNotFoundException ex) {
		log.error("Restaurant Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Restaurant Not Found Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}
}
