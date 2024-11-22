package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.exception.error;

public class InvalidRestaurantOpenCloseTimeException extends RuntimeException {
	public InvalidRestaurantOpenCloseTimeException(String message) {
		super(message);
	}
}
