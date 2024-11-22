package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.exception.error;

public class RestaurantCategoryNotFoundException extends RuntimeException {
	public RestaurantCategoryNotFoundException(String message) {
		super(message);
	}
}