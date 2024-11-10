package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.repository;

import java.util.List;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.domain.Restaurant;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.domain.RestaurantFilter;

public interface RestaurantCustomRepository {

	public List<Restaurant> findRestaurantsByFilter(RestaurantFilter filter);
}
