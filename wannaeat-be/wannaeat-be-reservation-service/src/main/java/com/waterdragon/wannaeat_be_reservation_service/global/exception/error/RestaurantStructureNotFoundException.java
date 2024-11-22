package com.waterdragon.wannaeat_be_reservation_service.global.exception.error;

public class RestaurantStructureNotFoundException extends RuntimeException {
	public RestaurantStructureNotFoundException(String message) {
		super(message);
	}
}
