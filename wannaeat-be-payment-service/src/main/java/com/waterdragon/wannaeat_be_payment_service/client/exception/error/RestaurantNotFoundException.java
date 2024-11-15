package com.waterdragon.wannaeat_be_payment_service.client.exception.error;

public class RestaurantNotFoundException extends RuntimeException {
	public RestaurantNotFoundException(String message) {
		super(message);
	}
}
