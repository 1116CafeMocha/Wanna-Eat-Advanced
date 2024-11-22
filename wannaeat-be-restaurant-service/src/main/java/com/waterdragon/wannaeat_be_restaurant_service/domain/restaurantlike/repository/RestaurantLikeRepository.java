package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.domain.Restaurant;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.domain.RestaurantLike;

public interface RestaurantLikeRepository extends JpaRepository<RestaurantLike, Long> {

	Optional<RestaurantLike> findByUserIdAndRestaurant(Long userId, Restaurant restaurant);

	List<RestaurantLike> findByUserId(Long userId);
}
