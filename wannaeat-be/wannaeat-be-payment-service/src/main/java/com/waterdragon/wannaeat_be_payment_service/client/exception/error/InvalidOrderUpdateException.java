package com.waterdragon.wannaeat_be_payment_service.client.exception.error;

public class InvalidOrderUpdateException extends RuntimeException {
	public InvalidOrderUpdateException(String message) {
		super(message);
	}
}
