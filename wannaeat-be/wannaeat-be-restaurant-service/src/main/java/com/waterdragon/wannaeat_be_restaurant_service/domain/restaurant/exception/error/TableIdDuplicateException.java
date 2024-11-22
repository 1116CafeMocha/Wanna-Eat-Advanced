package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.exception.error;

public class TableIdDuplicateException extends RuntimeException {
	public TableIdDuplicateException(String message) {
		super(message);
	}
}
