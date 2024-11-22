package com.waterdragon.wannaeat_be_order_service.exception.error;

public class OrderNotFoundException extends RuntimeException {
	public OrderNotFoundException(String message) {
		super(message);
	}
}
