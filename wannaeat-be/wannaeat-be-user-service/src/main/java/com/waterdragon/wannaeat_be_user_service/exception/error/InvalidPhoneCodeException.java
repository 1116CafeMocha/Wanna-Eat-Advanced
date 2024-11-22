package com.waterdragon.wannaeat_be_user_service.exception.error;

public class InvalidPhoneCodeException extends RuntimeException {
	public InvalidPhoneCodeException(String message) {
		super(message);
	}
}
