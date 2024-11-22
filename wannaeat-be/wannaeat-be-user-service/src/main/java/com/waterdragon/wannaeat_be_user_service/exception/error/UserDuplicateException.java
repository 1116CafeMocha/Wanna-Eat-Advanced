package com.waterdragon.wannaeat_be_user_service.exception.error;

public class UserDuplicateException extends RuntimeException {
	public UserDuplicateException(String message) {
		super(message);
	}
}
