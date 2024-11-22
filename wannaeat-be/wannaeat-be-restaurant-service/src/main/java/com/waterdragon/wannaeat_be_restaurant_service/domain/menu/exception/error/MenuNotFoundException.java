package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.exception.error;

public class MenuNotFoundException extends RuntimeException {
	public MenuNotFoundException(String message) {
		super(message);
	}
}
