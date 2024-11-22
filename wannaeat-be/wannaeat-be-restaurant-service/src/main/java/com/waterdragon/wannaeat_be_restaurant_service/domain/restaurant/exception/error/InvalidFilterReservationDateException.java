package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.exception.error;

public class InvalidFilterReservationDateException extends RuntimeException {
	public InvalidFilterReservationDateException(String message) {
		super(message);
	}
}
