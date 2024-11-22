package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.exception.error;

public class DuplicateBusinessNumberException extends RuntimeException {
	public DuplicateBusinessNumberException(String message) {
		super(message);
	}
}
