package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.exception.error;

public class AlreadyCancelledReservationException extends RuntimeException {
	public AlreadyCancelledReservationException(String message) {
		super(message);
	}
}
