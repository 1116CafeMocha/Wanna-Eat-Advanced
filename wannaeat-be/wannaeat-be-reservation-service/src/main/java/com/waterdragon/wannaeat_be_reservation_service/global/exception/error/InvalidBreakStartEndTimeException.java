package com.waterdragon.wannaeat_be_reservation_service.global.exception.error;

public class InvalidBreakStartEndTimeException extends RuntimeException {
	public InvalidBreakStartEndTimeException(String message) {
		super(message);
	}
}