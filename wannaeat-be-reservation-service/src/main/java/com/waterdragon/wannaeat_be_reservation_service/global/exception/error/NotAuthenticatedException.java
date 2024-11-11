package com.waterdragon.wannaeat_be_reservation_service.global.exception.error;

public class NotAuthenticatedException extends RuntimeException {
	public NotAuthenticatedException(String message) {
		super(message);
	}
}
