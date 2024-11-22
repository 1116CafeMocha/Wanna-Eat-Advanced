package com.waterdragon.wannaeat_be_payment_service.client.exception.error;

public class InvalidPriceException extends RuntimeException {
	public InvalidPriceException(String message) {
		super(message);
	}
}