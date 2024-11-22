package com.waterdragon.wannaeat_be_order_service.client.exception.error;

public class OrderMenuNotFoundException extends RuntimeException {
	public OrderMenuNotFoundException(String message) {
		super(message);
	}
}
