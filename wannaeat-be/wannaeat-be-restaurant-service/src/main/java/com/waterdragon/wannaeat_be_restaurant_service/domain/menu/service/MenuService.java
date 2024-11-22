package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.service;

import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.request.MenuNameMapInternalRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response.MenuDetailIdPriceRestaurantNameInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response.MenuNameMapInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.request.edit.MenuEditRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.request.register.MenuRegisterRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.response.list.MenuListResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.response.list.RestaurantListMenuNameImageInternalResponseDto;

public interface MenuService {

	void registerMenu(MenuRegisterRequestDto menuRegisterRequestDto, MultipartFile multipartFile, Long userId);

	MenuListResponseDto getListMenuByRestaurantId(Long restaurantId);

	void editMenu(Long menuId, MenuEditRequestDto menuEditRequestDto, MultipartFile multipartFile, Long userId);

	void removeMenu(Long menuId, Long userId);

	RestaurantListMenuNameImageInternalResponseDto getListMenuNameImageByMenuId(List<Long> menus);

	MenuDetailIdPriceRestaurantNameInternalResponseDto getDetailMenuIdPriceById(Long menuId);

	MenuNameMapInternalResponseDto getMapMenuNameByIds(MenuNameMapInternalRequestDto menuNameMapInternalRequestDto);
}
