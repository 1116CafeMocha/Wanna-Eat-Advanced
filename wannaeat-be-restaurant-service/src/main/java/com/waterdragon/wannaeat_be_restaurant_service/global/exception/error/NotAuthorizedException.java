package com.waterdragon.wannaeat_be_restaurant_service.global.exception.error;

public class NotAuthorizedException extends RuntimeException {
	public NotAuthorizedException(String message) {
		super(message);
	}
}
