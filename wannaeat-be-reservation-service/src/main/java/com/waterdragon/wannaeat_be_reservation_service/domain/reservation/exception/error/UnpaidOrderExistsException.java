package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.exception.error;

public class UnpaidOrderExistsException extends RuntimeException {
	public UnpaidOrderExistsException(String message) {
		super(message);
	}
}
