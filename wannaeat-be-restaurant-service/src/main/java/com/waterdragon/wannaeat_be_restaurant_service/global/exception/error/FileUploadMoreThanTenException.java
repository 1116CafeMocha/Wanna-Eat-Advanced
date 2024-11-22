package com.waterdragon.wannaeat_be_restaurant_service.global.exception.error;

public class FileUploadMoreThanTenException extends RuntimeException {
	public FileUploadMoreThanTenException(String message) {
		super(message);
	}
}
