package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.exception.error;

public class LikeNotFoundException extends RuntimeException {
	public LikeNotFoundException(String message) {
		super(message);
	}
}
