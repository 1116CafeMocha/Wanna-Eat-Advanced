package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.service;

import org.springframework.web.multipart.MultipartFile;

import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.request.edit.MenuEditRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.request.register.MenuRegisterRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.response.list.MenuListResponseDto;

public interface MenuService {

	void registerMenu(MenuRegisterRequestDto menuRegisterRequestDto, MultipartFile multipartFile, Long userId);

	MenuListResponseDto getListMenuByRestaurantId(Long restaurantId);

	void editMenu(Long menuId, MenuEditRequestDto menuEditRequestDto, MultipartFile multipartFile, Long userId);

	void removeMenu(Long menuId, Long userId);
}
