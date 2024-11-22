package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.domain.Menu;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.domain.Restaurant;

public interface MenuRepository extends JpaRepository<Menu, Long> {

	Optional<Menu> findByMenuIdAndDeletedFalse(Long MenuId);

	List<Menu> findAllByRestaurantAndDeletedFalse(Restaurant restaurant);

	List<Menu> findByMenuIdIn(List<Long> menus);
}
