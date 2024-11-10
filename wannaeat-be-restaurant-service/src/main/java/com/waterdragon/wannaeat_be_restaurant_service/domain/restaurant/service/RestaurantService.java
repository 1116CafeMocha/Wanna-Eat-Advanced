package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.service;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.request.register.RestaurantRegisterRequestDto;

public interface RestaurantService {

	Long registerRestaurant(RestaurantRegisterRequestDto restaurantRegisterRequestDto, Long userId);

}
