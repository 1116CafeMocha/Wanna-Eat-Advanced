package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.exception.error;

public class RestaurantAlreadyExistException extends RuntimeException {
	public RestaurantAlreadyExistException(String message) {
		super(message);
	}
}
