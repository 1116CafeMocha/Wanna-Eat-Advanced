package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.request.edit.RestaurantEditRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.request.register.RestaurantRegisterRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.detail.RestaurantDetailResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.list.RestaurantCategoryListResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.list.RestaurantMapListResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.detail.RestaurantDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.detail.RestaurantDetailQrInfoInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.request.detail.RestaurantDetailTimeInternalResponseDto;

public interface RestaurantService {

	Long registerRestaurant(RestaurantRegisterRequestDto restaurantRegisterRequestDto, Long userId);

	RestaurantMapListResponseDto getListRestaurantsByFilter(Long categoryId, String keyword, LocalDate reservationDate,
		LocalTime startTime, LocalTime endTime, Integer memberCount, Double latitude, Double longitude);

	RestaurantDetailResponseDto getDetailRestaurantByRestaurantId(Long restaurantId, Long userId);

	RestaurantCategoryListResponseDto getListRestaurantCategories();

	void editRestaurant(Long restaurantId, RestaurantEditRequestDto restaurantEditRequestDto,
		List<MultipartFile> multipartFiles, Long userId);

	RestaurantDetailTimeInternalResponseDto getRestaurantDetailTimeByRestaurantId(Long restaurantId);

	RestaurantDetailInternalResponseDto getRestaurantDetailByIdWithLock(Long restaurantId);

	RestaurantDetailQrInfoInternalResponseDto getRestaurantQrInfo(Long restaurantId);
}
