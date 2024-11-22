package com.waterdragon.wannaeat_be_reservation_service.global.exception.error;

public class UserNotFoundException extends RuntimeException {
	public UserNotFoundException(String message) {
		super(message);
	}
}
