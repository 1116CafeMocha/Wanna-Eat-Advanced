package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.exception.error;

public class ReservationNotFoundException extends RuntimeException {
	public ReservationNotFoundException(String message) {
		super(message);
	}
}
