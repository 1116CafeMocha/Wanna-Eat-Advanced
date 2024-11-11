package com.waterdragon.wannaeat_be_user_service.exception;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import com.waterdragon.wannaeat_be_user_service.dto.external.response.ErrorResponseDto;
import com.waterdragon.wannaeat_be_user_service.exception.error.InvalidPhoneCodeException;
import com.waterdragon.wannaeat_be_user_service.exception.error.InvalidSignUpRoleException;
import com.waterdragon.wannaeat_be_user_service.exception.error.NicknameDuplicateException;
import com.waterdragon.wannaeat_be_user_service.exception.error.PhoneCodeExpiredException;
import com.waterdragon.wannaeat_be_user_service.exception.error.PhoneCodeNotSentException;
import com.waterdragon.wannaeat_be_user_service.exception.error.PhoneDuplicateException;
import com.waterdragon.wannaeat_be_user_service.exception.error.UserDuplicateException;
import com.waterdragon.wannaeat_be_user_service.exception.error.UserNotFoundException;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestControllerAdvice
public class UserExceptionHandler {

	// 유저 존재 안함
	@ExceptionHandler(UserNotFoundException.class)
	public final ResponseEntity<ErrorResponseDto> handleUserNotFoundException(
		UserNotFoundException ex) {
		log.error("User Not Found Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("User Not Found", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 닉네임 중복
	@ExceptionHandler(NicknameDuplicateException.class)
	public final ResponseEntity<ErrorResponseDto> handleNicknameDuplicateException(
		NicknameDuplicateException ex) {
		log.error("Nickname Duplicate Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Nickname Duplicate", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.CONFLICT);
	}

	// 회원 중복
	@ExceptionHandler(UserDuplicateException.class)
	public final ResponseEntity<ErrorResponseDto> handleUserDuplicateException(
		UserDuplicateException ex) {
		log.error("User Duplicate Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("User Duplicate", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.CONFLICT);
	}

	// 회원가입 시 Role이 GUEST인 경우 (CUSTOMER, MANAGER 2가지 중 하나여야함.)
	@ExceptionHandler(InvalidSignUpRoleException.class)
	public final ResponseEntity<ErrorResponseDto> handleInvalidSignUpRoleException(
		InvalidSignUpRoleException ex) {
		log.error("Invalid SignUp Role Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Invalid SignUp Role", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	// 전화번호 중복
	@ExceptionHandler(PhoneDuplicateException.class)
	public final ResponseEntity<ErrorResponseDto> handlePhoneDuplicateException(
		PhoneDuplicateException ex) {
		log.error("Phone Duplicate Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Phone Duplicate", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.CONFLICT);
	}

	// 인증번호 전송되지 않았음
	@ExceptionHandler(PhoneCodeNotSentException.class)
	public final ResponseEntity<ErrorResponseDto> handlePhoneCodeNotSentException(
		PhoneCodeNotSentException ex) {
		log.error("Phone Code Not Sent Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Phone Code Not Sent", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.INTERNAL_SERVER_ERROR);
	}

	// 휴대폰 인증코드 만료
	@ExceptionHandler(PhoneCodeExpiredException.class)
	public final ResponseEntity<ErrorResponseDto> handlePhoneCodeExpiredException(
		PhoneCodeExpiredException ex) {
		log.error("Phone Code Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Phone Code Expired", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.NOT_FOUND);
	}

	// 휴대폰 인증코드 불일치
	@ExceptionHandler(InvalidPhoneCodeException.class)
	public final ResponseEntity<ErrorResponseDto> handleInvalidPhoneCodeException(
		InvalidPhoneCodeException ex) {
		log.error("Invalid Phone Code Exception : {}", ex.getMessage(), ex);
		ex.printStackTrace();
		ErrorResponseDto error = new ErrorResponseDto("Invalid Phone Code", ex.getMessage());
		return new ResponseEntity<>(error, HttpStatus.BAD_REQUEST);
	}

	// 유효성 검증 실패
	@ExceptionHandler(MethodArgumentNotValidException.class)
	public final ResponseEntity<ErrorResponseDto> handleMethodArgumentNotValidException(
		MethodArgumentNotValidException ex) {
		log.error("Validation Error: {}", ex.getMessage(), ex);
		ex.printStackTrace();

		// 필드별 오류 메시지 생성
		Map<String, String> errors = new HashMap<>();
		for (FieldError error : ex.getBindingResult().getFieldErrors()) {
			errors.put(error.getField(), error.getDefaultMessage());
		}

		// 오류 응답 생성
		ErrorResponseDto errorResponse = new ErrorResponseDto("Validation Failed", errors.toString());
		return new ResponseEntity<>(errorResponse, HttpStatus.BAD_REQUEST);
	}
}
