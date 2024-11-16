package com.waterdragon.wannaeat_be_payment_service.client.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.waterdragon.wannaeat_be_payment_service.client.exception.error.InvalidOrderUpdateException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.InvalidPaymentException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.InvalidPriceException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.InvalidUserPasswordException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.MenuCountRequestMoreThanUnpaidException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.MenuNameMapNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.MenuNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.OrderListNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.ReservationFailedException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.ReservationNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.RestaurantNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.client.exception.error.UserNotFoundException;
import com.waterdragon.wannaeat_be_payment_service.dto.response.ErrorResponseDto;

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

	// 메뉴 존재 안함
	@ExceptionHandler(MenuNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleMenuNotFoundException(
		MenuNotFoundException ex) {
		log.error("Menu Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Menu Not Found Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 메뉴 Map 존재 안함
	@ExceptionHandler(MenuNameMapNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleMenuNameMapNotFoundException(
		MenuNameMapNotFoundException ex) {
		log.error("Menu Name Map Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Menu Name Map Not Found Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 메뉴 결제 요청 수량이 미결제 수량보다 많음
	@ExceptionHandler(MenuCountRequestMoreThanUnpaidException.class)
	public final ResponseEntity<ErrorResponseDto> handleMenuCountRequestMoreThanUnpaidException(
		MenuCountRequestMoreThanUnpaidException ex) {
		log.error("Menu Count Request More Than Unpaid Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Menu Count Request More Than Unpaid Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	// 미유효 결제 (tid, KakaoPaymentRequestDto)
	@ExceptionHandler(InvalidPaymentException.class)
	public final ResponseEntity<ErrorResponseDto> handleInvalidPaymentException(
		InvalidPaymentException ex) {
		log.error("Invalid Payment(tid, KakaoPayemntRequestDto) Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Invalid Payment(tid, KakaoPayemntRequestDto) Exception",
			ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	// 주문 list 존재 안함
	@ExceptionHandler(OrderListNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleOrderListNotFoundException(
		OrderListNotFoundException ex) {
		log.error("Order List Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Order List Not Found Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 결제 요청으로 주문 수량 업데이트 중 에러 발생
	@ExceptionHandler(InvalidOrderUpdateException.class)
	public final ResponseEntity<ErrorResponseDto> handleInvalidOrderUpdateException(
		InvalidOrderUpdateException ex) {
		log.error("Order Update Error Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Order Update Error Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
	}

	// 유저 존재 안함
	@ExceptionHandler(UserNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleUserNotFoundException(
		UserNotFoundException ex) {
		log.error("User Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("User Not Found Exception", ex.getMessage());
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

	// 미유효 가격
	@ExceptionHandler(InvalidPriceException.class)
	public final ResponseEntity<ErrorResponseDto> handleInvalidPriceException(
		InvalidPriceException ex) {
		log.error("Invalid Price Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Invalid Price Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	// 예약 실패
	@ExceptionHandler(ReservationFailedException.class)
	public final ResponseEntity<ErrorResponseDto> handleReservationFailedException(
		ReservationFailedException ex) {
		log.error("Reservation Failed Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Reservation Failed Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
	}

	// 싸피페이 비밀번호 틀림
	@ExceptionHandler(InvalidUserPasswordException.class)
	public final ResponseEntity<ErrorResponseDto> handleInvalidUserPasswordException(
		InvalidUserPasswordException ex) {
		log.error("Invalid User Password Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Invalid User Password Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}
}
