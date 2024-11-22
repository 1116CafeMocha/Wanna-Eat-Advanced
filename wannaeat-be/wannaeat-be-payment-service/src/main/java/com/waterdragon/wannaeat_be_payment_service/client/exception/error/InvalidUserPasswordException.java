package com.waterdragon.wannaeat_be_payment_service.client.exception.error;

public class InvalidUserPasswordException extends RuntimeException {
	public InvalidUserPasswordException(String message) {
		super(message);
	}
}
