package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.exception.error;

public class FailureGenerateQrCodeException extends RuntimeException {
	public FailureGenerateQrCodeException(String message) {
		super(message);
	}
}
