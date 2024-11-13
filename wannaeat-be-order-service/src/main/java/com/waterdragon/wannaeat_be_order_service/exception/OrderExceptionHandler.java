package com.waterdragon.wannaeat_be_order_service.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.waterdragon.wannaeat_be_order_service.dto.response.ErrorResponseDto;
import com.waterdragon.wannaeat_be_order_service.exception.error.MenuNameNotFoundException;
import com.waterdragon.wannaeat_be_order_service.exception.error.OrderAlreadyServedException;
import com.waterdragon.wannaeat_be_order_service.exception.error.OrderNotFoundException;
import com.waterdragon.wannaeat_be_order_service.exception.error.UserNameNotFoundException;
import com.waterdragon.wannaeat_be_order_service.exception.error.UserNotFoundException;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestControllerAdvice
public class OrderExceptionHandler {

	// 주문 존재 안함
	@ExceptionHandler(OrderNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleOrderNotFoundException(
		OrderNotFoundException ex) {
		log.error("Not Found error : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Order Not Found", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 이미 서빙 완료된 주문
	@ExceptionHandler(OrderAlreadyServedException.class)
	public final ResponseEntity<ErrorResponseDto> handleOrderAlreadyServedException(
		OrderAlreadyServedException ex) {
		log.error("Bad Request error : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Order Already Served", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	// 메뉴 이름 없음
	@ExceptionHandler(MenuNameNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleMenuNameNotFoundException(
		MenuNameNotFoundException ex) {
		log.error("Menu Name Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Menu Name Not Found Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 유저 id 없음
	@ExceptionHandler(UserNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleUserNotFoundException(
		UserNotFoundException ex) {
		log.error("User Id Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("User Id Not Found Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 유저 이름 없음
	@ExceptionHandler(UserNameNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleUserNameNotFoundException(
		UserNameNotFoundException ex) {
		log.error("User Name Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("User Name Not Found Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}
}
