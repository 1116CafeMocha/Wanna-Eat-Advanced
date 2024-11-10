package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.domain.Restaurant;

import jakarta.persistence.LockModeType;

public interface RestaurantRepository extends JpaRepository<Restaurant, Long>, RestaurantCustomRepository {

	Optional<Restaurant> findByRestaurantId(Long restaurantId);

	Optional<Restaurant> findByUserId(Long userId);

	@Lock(LockModeType.PESSIMISTIC_WRITE)
	@Query("SELECT r FROM Restaurant r WHERE r.restaurantId = :restaurantId")
	Optional<Restaurant> findByRestaurantIdWithLock(@Param("restaurantId") Long restaurantId);

	Optional<Restaurant> findByRestaurantIdAndUserId(Long restaurantId, Long userId);

	Optional<Restaurant> findByBusinessNumber(String businessNumber);

	Optional<Restaurant> findByBusinessNumberAndRestaurantIdNot(String businessNumber, Long restaurantId);
}
