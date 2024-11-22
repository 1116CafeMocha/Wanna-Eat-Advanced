package com.waterdragon.wannaeat_be_user_service.exception.error;

public class UserNotFoundException extends RuntimeException {
	public UserNotFoundException(String message) {
		super(message);
	}
}
