package com.waterdragon.wannaeat_be_reservation_service.global.exception.error;

public class RestaurantNotFoundException extends RuntimeException {
	public RestaurantNotFoundException(String message) {
		super(message);
	}
}
