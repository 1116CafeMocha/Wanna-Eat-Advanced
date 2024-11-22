package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.list;

import java.util.List;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.detail.RestaurantMapDetailResponseDto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class RestaurantMapListResponseDto {

	private List<RestaurantMapDetailResponseDto> restaurantMapDetailResponseDtos;
}
