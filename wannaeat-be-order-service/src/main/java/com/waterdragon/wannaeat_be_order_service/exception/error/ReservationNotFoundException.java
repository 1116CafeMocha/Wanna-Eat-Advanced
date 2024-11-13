package com.waterdragon.wannaeat_be_order_service.exception.error;

public class ReservationNotFoundException extends RuntimeException {
	public ReservationNotFoundException(String message) {
		super(message);
	}
}
