package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.domain.Restaurant;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.response.detail.RestaurantDetailIdInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.repository.RestaurantRepository;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.service.RestaurantService;
import com.waterdragon.wannaeat_be_restaurant_service.response.ResponseDto;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/internal")
public class RestaurantInternalController {

	private final RestaurantService restaurantService;
	private final RestaurantRepository restaurantRepository;

	/**
	 * 사용자 식당 id 조회 API
	 *
	 * @return RestaurantDetailIdInternalResponseDto 식당 id
	 */
	@GetMapping("/users/{userId}/restaurants")
	public ResponseEntity<ResponseDto<RestaurantDetailIdInternalResponseDto>> getRestaurantIdByUserId(
		@PathVariable Long userId) {
		Restaurant restaurant = restaurantRepository.findByUserId(userId).orElse(null);
		Long restaurantId = (restaurant != null) ? restaurant.getRestaurantId() : null;

		RestaurantDetailIdInternalResponseDto restaurantDetailIdInternalResponseDto = RestaurantDetailIdInternalResponseDto.builder()
			.restaurantId(restaurantId)
			.build();

		ResponseDto<RestaurantDetailIdInternalResponseDto> responseDto = ResponseDto.<RestaurantDetailIdInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("유저 식당 id 정보")
			.data(restaurantDetailIdInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

}
