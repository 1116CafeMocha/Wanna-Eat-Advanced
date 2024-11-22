package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.exception.error;

public class InvalidUserLocationException extends RuntimeException {
	public InvalidUserLocationException(String message) {
		super(message);
	}
}