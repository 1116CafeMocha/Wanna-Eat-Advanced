package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.exception.error;

public class MenuCategoryNotFoundException extends RuntimeException {
	public MenuCategoryNotFoundException(String message) {
		super(message);
	}
}
