package com.waterdragon.wannaeat_be_payment_service.client.exception.error;

public class InvalidPaymentException extends RuntimeException {
	public InvalidPaymentException(String message) {
		super(message);
	}
}
