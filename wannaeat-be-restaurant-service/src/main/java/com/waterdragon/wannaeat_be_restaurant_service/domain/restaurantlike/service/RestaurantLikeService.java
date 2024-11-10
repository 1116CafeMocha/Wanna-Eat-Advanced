package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.service;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.dto.external.response.list.UserLikeListResponseDto;

public interface RestaurantLikeService {

	void registerRestaurantLike(Long restaurantId, Long userId);

	UserLikeListResponseDto getListUserLikeRestaurant(Long userId);

	void removeRestaurantLike(Long restaurantId, Long userId);
}
