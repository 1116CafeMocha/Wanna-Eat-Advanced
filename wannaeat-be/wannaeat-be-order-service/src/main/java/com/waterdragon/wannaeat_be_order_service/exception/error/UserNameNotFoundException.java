package com.waterdragon.wannaeat_be_order_service.exception.error;

public class UserNameNotFoundException extends RuntimeException {
	public UserNameNotFoundException(String message) {
		super(message);
	}
}
