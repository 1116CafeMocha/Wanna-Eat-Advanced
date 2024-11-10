package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.service;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.request.register.RestaurantStructureRegisterRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.detail.RestaurantStructureDetailResponseDto;

public interface RestaurantStructureService {

	void registerRestaurantStructure(RestaurantStructureRegisterRequestDto restaurantStructureRegisterRequestDto,
		Long userId);

}
