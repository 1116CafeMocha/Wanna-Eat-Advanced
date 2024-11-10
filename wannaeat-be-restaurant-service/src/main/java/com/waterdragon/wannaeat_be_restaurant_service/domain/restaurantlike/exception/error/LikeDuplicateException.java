package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.exception.error;

public class LikeDuplicateException extends RuntimeException {
	public LikeDuplicateException(String message) {
		super(message);
	}
}
