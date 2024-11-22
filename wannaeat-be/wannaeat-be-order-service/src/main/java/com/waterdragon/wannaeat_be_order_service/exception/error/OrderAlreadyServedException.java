package com.waterdragon.wannaeat_be_order_service.exception.error;

public class OrderAlreadyServedException extends RuntimeException {
	public OrderAlreadyServedException(String message) {
		super(message);
	}
}
