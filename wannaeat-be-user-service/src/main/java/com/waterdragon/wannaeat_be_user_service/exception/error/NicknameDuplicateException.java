package com.waterdragon.wannaeat_be_user_service.exception.error;

public class NicknameDuplicateException extends RuntimeException {
	public NicknameDuplicateException(String message) {
		super(message);
	}
}
