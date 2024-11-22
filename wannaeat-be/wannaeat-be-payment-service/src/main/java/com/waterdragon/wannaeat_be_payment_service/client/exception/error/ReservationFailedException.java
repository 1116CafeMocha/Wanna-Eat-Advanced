package com.waterdragon.wannaeat_be_payment_service.client.exception.error;

public class ReservationFailedException extends RuntimeException {
	public ReservationFailedException(String message) {
		super(message);
	}
}
