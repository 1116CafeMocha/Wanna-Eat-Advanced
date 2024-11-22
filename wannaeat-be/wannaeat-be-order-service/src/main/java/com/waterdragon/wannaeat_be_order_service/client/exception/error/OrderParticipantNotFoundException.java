package com.waterdragon.wannaeat_be_order_service.client.exception.error;

public class OrderParticipantNotFoundException extends RuntimeException {
	public OrderParticipantNotFoundException(String message) {
		super(message);
	}
}
