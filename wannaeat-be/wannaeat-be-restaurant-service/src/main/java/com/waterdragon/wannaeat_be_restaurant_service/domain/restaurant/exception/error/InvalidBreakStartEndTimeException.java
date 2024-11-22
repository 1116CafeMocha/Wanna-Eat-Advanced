package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.exception.error;

public class InvalidBreakStartEndTimeException extends RuntimeException {
	public InvalidBreakStartEndTimeException(String message) {
		super(message);
	}
}