package com.waterdragon.wannaeat_be_restaurant_service.global.exception.error;

public class BadRequestException extends RuntimeException {
	public BadRequestException(String message) {
		super(message);
	}
}
