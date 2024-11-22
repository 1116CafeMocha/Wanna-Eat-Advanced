package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.exception.error;

public class TimeRequestWithoutDateException extends RuntimeException {
	public TimeRequestWithoutDateException(String message) {
		super(message);
	}
}
