package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.exception.error;

public class DuplicateReservationTableException extends RuntimeException {
	public DuplicateReservationTableException(String message) {
		super(message);
	}
}
