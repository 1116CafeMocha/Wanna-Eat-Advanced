package com.waterdragon.wannaeat_be_statistic_service.client;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.MenuDetailAllInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.RestaurantDetailIdNameImageInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.RestaurantDetailIdNameInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.RestaurantDetailTimeInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.RestaurantDetailUserIdInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.list.RestaurantListTableNumberInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.global.response.ResponseDto;

@FeignClient(name = "restaurant-service")
public interface RestaurantServiceClient {

	@GetMapping("/internal/users/{userId}/restaurant")
	ResponseEntity<ResponseDto<RestaurantDetailIdNameInternalResponseDto>> getRestaurantIdNameByUserId(
		@PathVariable(name = "userId") Long userId);

	@GetMapping("/internal/restaurants/{restaurantId}/name")
	ResponseEntity<ResponseDto<RestaurantDetailIdNameInternalResponseDto>> getRestaurantNameByRestaurantId(
		@PathVariable Long restaurantId);

	@GetMapping("/internal/restaurants/{restaurantId}/time")
	ResponseEntity<ResponseDto<RestaurantDetailTimeInternalResponseDto>> getRestaurantDetailTimeByRestaurantId(
		@PathVariable Long restaurantId);

	@GetMapping("/internal/restaurants/{restaurantId}/image")
	ResponseEntity<ResponseDto<RestaurantDetailIdNameImageInternalResponseDto>> getRestaurantNameAndImageByRestaurantId(
		@PathVariable Long restaurantId);

	@GetMapping("/internal/restaurants/users/{userId}/validate")
	boolean validateRestaurantByUserId(@PathVariable Long userId);

	@GetMapping("/internal/restaurants/{restaurantId}/validate")
	boolean validateRestaurantByRestaurantId(@PathVariable Long restaurantId);

	@GetMapping("/internal/restaurants-structure/restaurants/{restaurantId}/validate")
	boolean validateRestaurantStructureByRestaurantId(@PathVariable Long restaurantId);

	@GetMapping("/internal/restaurants-structure/{restaurantId}/table")
	ResponseEntity<ResponseDto<RestaurantListTableNumberInternalResponseDto>> getListRestaurantTableNumberByRestaurantId(
		@PathVariable Long restaurantId);

	@GetMapping("internal/restaurants/{restaurantId}/user")
	ResponseEntity<ResponseDto<RestaurantDetailUserIdInternalResponseDto>> getUserIdByRestaurantId(
		@PathVariable Long restaurantId);

	@GetMapping("internal/menus/restaurants/{restaurantId}")
	ResponseEntity<ResponseDto<List<MenuDetailAllInternalResponseDto>>> getMenuDetailByRestaurantId(
		@PathVariable Long restaurantId);

}
