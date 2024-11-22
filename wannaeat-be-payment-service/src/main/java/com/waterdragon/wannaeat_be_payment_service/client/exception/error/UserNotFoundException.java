package com.waterdragon.wannaeat_be_payment_service.client.exception.error;

public class UserNotFoundException extends RuntimeException {
	public UserNotFoundException(String message) {
		super(message);
	}
}
