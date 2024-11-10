package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.service;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.request.register.RestaurantRegisterRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.detail.RestaurantDetailResponseDto;

public interface RestaurantService {

	Long registerRestaurant(RestaurantRegisterRequestDto restaurantRegisterRequestDto, Long userId);

	RestaurantDetailResponseDto getDetailRestaurantByRestaurantId(Long restaurantId, Long userId);

}
