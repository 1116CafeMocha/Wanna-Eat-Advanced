package com.waterdragon.wannaeat_be_user_service.exception.error;

public class PhoneCodeExpiredException extends RuntimeException {
	public PhoneCodeExpiredException(String message) {
		super(message);
	}
}
