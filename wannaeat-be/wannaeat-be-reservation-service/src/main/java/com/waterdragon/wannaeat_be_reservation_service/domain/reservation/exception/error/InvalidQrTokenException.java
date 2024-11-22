package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.exception.error;

public class InvalidQrTokenException extends RuntimeException {
	public InvalidQrTokenException(String message) {
		super(message);
	}
}
