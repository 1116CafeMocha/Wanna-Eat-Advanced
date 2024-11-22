package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.exception.error;

public class ReservationOrderExistException extends RuntimeException {
	public ReservationOrderExistException(String message) {
		super(message);
	}
}
