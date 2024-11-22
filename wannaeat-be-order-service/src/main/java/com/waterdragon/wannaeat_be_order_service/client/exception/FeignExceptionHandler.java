package com.waterdragon.wannaeat_be_order_service.client.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.waterdragon.wannaeat_be_order_service.client.exception.error.OrderMenuNotFoundException;
import com.waterdragon.wannaeat_be_order_service.client.exception.error.OrderParticipantNotFoundException;
import com.waterdragon.wannaeat_be_order_service.dto.response.ErrorResponseDto;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestControllerAdvice
public class FeignExceptionHandler {

	// order participant 없음 에러
	@ExceptionHandler(OrderParticipantNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleOrderParticipantNotFoundException(OrderParticipantNotFoundException ex) {
		log.error("Order Participant Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Order Participant Not Found Exception", ex.getMessage());

		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// order menu 없음 에러
	@ExceptionHandler(OrderMenuNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleOrderMenuNotFoundException(OrderMenuNotFoundException ex) {
		log.error("Order Menu Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Order Menu Not Found Exception", ex.getMessage());

		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}
}
