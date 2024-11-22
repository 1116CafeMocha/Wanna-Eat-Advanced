package com.waterdragon.wannaeat_be_payment_service.client.exception.error;

public class OrderListNotFoundException extends RuntimeException {
	public OrderListNotFoundException(String message) {
		super(message);
	}
}
