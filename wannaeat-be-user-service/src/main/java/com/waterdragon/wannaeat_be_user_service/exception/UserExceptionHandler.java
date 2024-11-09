package com.waterdragon.wannaeat_be_user_service.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.waterdragon.wannaeat_be_user_service.dto.external.response.ErrorResponseDto;
import com.waterdragon.wannaeat_be_user_service.exception.error.UserNotFoundException;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestControllerAdvice
public class UserExceptionHandler {

	// 유저 존재 안함.
	@ExceptionHandler(UserNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleUserNotFoundException(
		UserNotFoundException ex) {
		log.error("User Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("User Not Found", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}
}
