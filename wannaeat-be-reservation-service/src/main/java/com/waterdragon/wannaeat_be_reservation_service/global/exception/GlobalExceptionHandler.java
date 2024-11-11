package com.waterdragon.wannaeat_be_reservation_service.global.exception;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.waterdragon.wannaeat_be_reservation_service.global.exception.error.InvalidBreakStartEndTimeException;
import com.waterdragon.wannaeat_be_reservation_service.global.exception.error.InvalidFilterReservationDateException;
import com.waterdragon.wannaeat_be_reservation_service.global.exception.error.InvalidFilterTimeSequenceException;
import com.waterdragon.wannaeat_be_reservation_service.response.ErrorResponseDto;

import com.waterdragon.wannaeat_be_reservation_service.global.exception.error.BadRequestException;
import com.waterdragon.wannaeat_be_reservation_service.global.exception.error.NotAuthenticatedException;
import com.waterdragon.wannaeat_be_reservation_service.global.exception.error.NotAuthorizedException;
import com.waterdragon.wannaeat_be_reservation_service.global.exception.error.RestaurantNotFoundException;
import com.waterdragon.wannaeat_be_reservation_service.global.exception.error.RestaurantStructureNotFoundException;
import com.waterdragon.wannaeat_be_reservation_service.global.exception.error.UserNotFoundException;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

	// 서버 에러
	@ExceptionHandler(Exception.class)
	public final ResponseEntity<ErrorResponseDto> handleAllExceptions(Exception ex) {
		log.error("Server error : {}", ex.getMessage(), ex);  // 로그에 에러 메시지와 스택 트레이스 출력
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Server Error", ex.getMessage());

		return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
	}

	// Bad Request 에러
	@ExceptionHandler(BadRequestException.class)
	public final ResponseEntity<ErrorResponseDto> handleBadRequestException(BadRequestException ex) {
		log.error("Bad Request error : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Bad Request Error", ex.getMessage());

		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	// @Valid 유효성 검사 에러 처리
	@ExceptionHandler(MethodArgumentNotValidException.class)
	public final ResponseEntity<Map<String, String>> handleValidationExceptions(MethodArgumentNotValidException ex) {
		log.error("Bad Request error : {}", ex.getMessage(), ex);
		Map<String, String> errors = new HashMap<>();

		// 유효성 검사 에러 목록에서 필드 이름과 메시지 추출
		for (FieldError error : ex.getBindingResult().getFieldErrors()) {
			errors.put(error.getField(), error.getDefaultMessage());
		}

		// 400 Bad Request 응답으로 에러 정보 반환
		return new ResponseEntity<>(errors, HttpStatus.BAD_REQUEST);
	}

	// 비인증 에러
	@ExceptionHandler(NotAuthenticatedException.class)
	public final ResponseEntity<ErrorResponseDto> handleNotAuthenticatedException(NotAuthenticatedException ex) {
		log.error("Unauthorized error : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Not Authenticated", ex.getMessage());

		return new ResponseEntity<>(error, HttpStatus.UNAUTHORIZED);
	}

	// 비인가(권한 없음) 에러
	@ExceptionHandler(NotAuthorizedException.class)
	public final ResponseEntity<ErrorResponseDto> handleNotAuthorizedException(NotAuthorizedException ex) {
		log.error("Forbidden error : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Not Authorized", ex.getMessage());

		return new ResponseEntity<>(error, HttpStatus.FORBIDDEN);
	}

	// 존재하지 않는 사용자
	@ExceptionHandler(UserNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleUserNotFoundException(
		UserNotFoundException ex) {
		log.error("User Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("User Not Found", ex.getMessage());

		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 매장 존재 안함
	@ExceptionHandler(RestaurantNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleRestaurantNotFoundException(
		RestaurantNotFoundException ex) {
		log.error("Not Found error : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Restaurant Not Found", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 브레이크 타임 시작, 끝 시간 순서 오류
	@ExceptionHandler(InvalidBreakStartEndTimeException.class)
	public final ResponseEntity<ErrorResponseDto> handleInvalidBreakStartEndTimeException(
		InvalidBreakStartEndTimeException ex) {
		log.error("Bad Request error : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Invalid Break Start End Time", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}


	// 필터링 요청 시간 순서 오류
	@ExceptionHandler(InvalidFilterTimeSequenceException.class)
	public final ResponseEntity<ErrorResponseDto> handleInvalidFilterTimeSequenceException(
		InvalidFilterTimeSequenceException ex) {
		log.error("Bad Request error : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Invalid Filter Time Sequence", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	// 필터링 오늘 이전의 날짜로 요청
	@ExceptionHandler(InvalidFilterReservationDateException.class)
	public final ResponseEntity<ErrorResponseDto> handleInvalidFilterReservationDateException(
		InvalidFilterReservationDateException ex) {
		log.error("Bad Request error : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Invalid Filter Reservation Date", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}


	// 매장 구조도 존재 안함
	@ExceptionHandler(RestaurantStructureNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleRestaurantStructureNotFoundException(
		RestaurantStructureNotFoundException ex) {
		log.error("Not Found error : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Restaurant Structure Not Found", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

}
