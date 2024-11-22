package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.detail;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class RestaurantCategoryDetailResponseDto {

	private Long restaurantCategoryId;
	private String restaurantCategoryName;
	private String restaurantCategoryImage;
}
