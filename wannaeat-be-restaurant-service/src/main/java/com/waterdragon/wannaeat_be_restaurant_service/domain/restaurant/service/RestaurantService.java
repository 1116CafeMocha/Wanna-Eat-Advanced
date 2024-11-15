package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.service;

import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.request.edit.RestaurantEditRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.request.register.RestaurantRegisterRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.detail.RestaurantDetailResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.list.RestaurantCategoryListResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.detail.RestaurantDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.request.detail.RestaurantDetailTimeInternalResponseDto;

public interface RestaurantService {

	Long registerRestaurant(RestaurantRegisterRequestDto restaurantRegisterRequestDto, Long userId);

	RestaurantDetailResponseDto getDetailRestaurantByRestaurantId(Long restaurantId, Long userId);

	RestaurantCategoryListResponseDto getListRestaurantCategories();

	void editRestaurant(Long restaurantId, RestaurantEditRequestDto restaurantEditRequestDto,
		List<MultipartFile> multipartFiles, Long userId);

	RestaurantDetailTimeInternalResponseDto getRestaurantDetailTimeByRestaurantId(Long restaurantId);

	RestaurantDetailInternalResponseDto getRestaurantDetailByIdWithLock(Long restaurantId);

}
