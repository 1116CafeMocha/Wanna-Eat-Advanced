package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.service;

import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.request.edit.MenuCategoryEditRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.request.register.MenuCategoryRegisterRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.response.list.MenuCategoryListResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.response.register.MenuCategoryRegisterResponseDto;

public interface MenuCategoryService {

	MenuCategoryRegisterResponseDto registerMenuCategory(MenuCategoryRegisterRequestDto menuCategoryRegisterRequestDto,
		Long userId);

	MenuCategoryListResponseDto getListMenuCategoryByRestaurantId(Long restaurantId);

	void editMenuCategory(Long menuCategoryId, MenuCategoryEditRequestDto menuCategoryEditRequestDto, Long userId);

	void removeMenuCategory(Long menuCategoryId, Long userId);
}
