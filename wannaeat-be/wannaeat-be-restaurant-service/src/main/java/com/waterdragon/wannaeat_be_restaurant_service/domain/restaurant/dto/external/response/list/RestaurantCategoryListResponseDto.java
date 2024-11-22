package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.list;

import java.util.List;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.detail.RestaurantCategoryDetailResponseDto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class RestaurantCategoryListResponseDto {
	List<RestaurantCategoryDetailResponseDto> restaurantCategories;
}
