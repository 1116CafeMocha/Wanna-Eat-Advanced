package com.waterdragon.wannaeat_be_payment_service.client.exception.error;

public class MenuNotFoundException extends RuntimeException {
	public MenuNotFoundException(String message) {
		super(message);
	}
}
