package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.exception.error;

public class RestaurantNotFoundException extends RuntimeException {
	public RestaurantNotFoundException(String message) {
		super(message);
	}
}
