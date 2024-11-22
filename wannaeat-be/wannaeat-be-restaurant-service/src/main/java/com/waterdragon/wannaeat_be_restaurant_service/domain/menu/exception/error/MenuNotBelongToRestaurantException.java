package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.exception.error;

public class MenuNotBelongToRestaurantException extends RuntimeException {
	public MenuNotBelongToRestaurantException(String message) {
		super(message);
	}
}
