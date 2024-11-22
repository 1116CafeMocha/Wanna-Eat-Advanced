package com.waterdragon.wannaeat_be_payment_service.client.exception.error;

public class ReservationNotFoundException extends RuntimeException {
	public ReservationNotFoundException(String message) {
		super(message);
	}
}
