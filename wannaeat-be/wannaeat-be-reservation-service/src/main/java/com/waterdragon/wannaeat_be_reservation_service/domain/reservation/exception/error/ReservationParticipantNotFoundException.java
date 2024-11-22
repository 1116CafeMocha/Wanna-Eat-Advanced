package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.exception.error;

public class ReservationParticipantNotFoundException extends RuntimeException {
	public ReservationParticipantNotFoundException(String message) {
		super(message);
	}
}
