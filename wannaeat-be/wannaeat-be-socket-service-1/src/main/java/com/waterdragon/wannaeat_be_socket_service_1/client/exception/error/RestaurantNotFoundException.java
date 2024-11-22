package com.waterdragon.wannaeat_be_socket_service_1.client.exception.error;

public class RestaurantNotFoundException extends RuntimeException {
	public RestaurantNotFoundException(String message) {
		super(message);
	}
}
