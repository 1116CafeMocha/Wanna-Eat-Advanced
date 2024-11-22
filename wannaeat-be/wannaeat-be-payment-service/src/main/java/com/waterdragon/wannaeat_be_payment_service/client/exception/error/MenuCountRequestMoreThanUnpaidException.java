package com.waterdragon.wannaeat_be_payment_service.client.exception.error;

public class MenuCountRequestMoreThanUnpaidException extends RuntimeException {
	public MenuCountRequestMoreThanUnpaidException(String message) {
		super(message);
	}
}
