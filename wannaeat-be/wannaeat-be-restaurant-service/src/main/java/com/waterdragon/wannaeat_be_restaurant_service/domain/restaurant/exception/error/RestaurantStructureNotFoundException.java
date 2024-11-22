package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.exception.error;

public class RestaurantStructureNotFoundException extends RuntimeException {
	public RestaurantStructureNotFoundException(String message) {
		super(message);
	}
}
