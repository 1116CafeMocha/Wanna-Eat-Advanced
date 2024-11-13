package com.waterdragon.wannaeat_be_order_service.exception.error;

public class MenuNameNotFoundException extends RuntimeException {
	public MenuNameNotFoundException(String message) {
		super(message);
	}
}
