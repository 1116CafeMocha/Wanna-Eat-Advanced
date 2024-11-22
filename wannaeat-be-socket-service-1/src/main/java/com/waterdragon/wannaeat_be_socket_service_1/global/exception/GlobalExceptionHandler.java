package com.waterdragon.wannaeat_be_socket_service_1.global.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.CartMenuCntMinusException;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.CartMenuNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.CartMenuPlusMinusException;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.CartNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.ChatMessageParameterException;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.MenuNotBelongToRestaurantException;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.MenuNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.ReservationParticipantNotMatchReservationException;
import com.waterdragon.wannaeat_be_socket_service_1.global.response.ErrorResponseDto;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

	// 채팅 페이징 값 입력 안함
	@ExceptionHandler(ChatMessageParameterException.class)
	public final ResponseEntity<ErrorResponseDto> handleChatMessageParameterException(
		ChatMessageParameterException ex) {
		log.error("Bad Request error : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Chat Message Parameter Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	// 장바구니 증감량이 +1, -1 이 아님.
	@ExceptionHandler(CartMenuPlusMinusException.class)
	public final ResponseEntity<ErrorResponseDto> handleCartMenuPlusMinusException(
		CartMenuPlusMinusException ex) {
		log.error("CartMenu PlusMinus Bad Request error : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("CartMenu PlusMinus Bad Request Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	// 메뉴 존재하지 않음.
	@ExceptionHandler(MenuNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleMenuNotFoundException(
		MenuNotFoundException ex) {
		log.error("Menu Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Menu Not Found Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 메뉴 존재하지 않음.
	@ExceptionHandler(MenuNotBelongToRestaurantException.class)
	public final ResponseEntity<ErrorResponseDto> handleMenuNotBelongToRestaurantException(
		MenuNotBelongToRestaurantException ex) {
		log.error("Menu Not Belong To Restaurant Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Menu Not Belong To Restaurant Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	// 메뉴 재고 수량 < 0
	@ExceptionHandler(CartMenuCntMinusException.class)
	public final ResponseEntity<ErrorResponseDto> handleCartMenuCntMinusException(
		CartMenuCntMinusException ex) {
		log.error("Cart Menu Cnt Minus Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Cart Menu Cnt Minus Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	// 장바구니 존재하지 않음.
	@ExceptionHandler(CartNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleCartNotFoundException(
		CartNotFoundException ex) {
		log.error("Cart Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Cart Not Found Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 장바구니 메뉴 존재하지 않음.
	@ExceptionHandler(CartMenuNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleCartMenuNotFoundException(
		CartMenuNotFoundException ex) {
		log.error("Cart Menu Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Cart Menu Not Found Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 예약 참가자와 예약이 매칭 안됨.
	@ExceptionHandler(ReservationParticipantNotMatchReservationException.class)
	public final ResponseEntity<ErrorResponseDto> handleReservationParticipantNotMatchReservationException(
		ReservationParticipantNotMatchReservationException ex) {
		log.error("ReservationParticipant Not Match Reservation Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("ReservationParticipant Not Match Reservation Exception", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}
}
