package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.domain.Restaurant;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.domain.RestaurantImage;

public interface RestaurantImageRepository extends JpaRepository<RestaurantImage, Long> {

	List<RestaurantImage> findAllByRestaurant(Restaurant restaurant);

	Optional<RestaurantImage> findTopByRestaurantOrderByImageIdAsc(Restaurant restaurant);
}
