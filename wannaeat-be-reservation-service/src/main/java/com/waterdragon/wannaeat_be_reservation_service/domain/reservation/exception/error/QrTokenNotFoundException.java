package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.exception.error;

public class QrTokenNotFoundException extends RuntimeException {
	public QrTokenNotFoundException(String message) {
		super(message);
	}
}
