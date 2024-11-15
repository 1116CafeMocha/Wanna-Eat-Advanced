package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.response.detail;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantDetailIdNameImageInternalResponseDto {

	private Long restaurantId;

	private String restaurantName;

	private String categoryName;

	private String image;
}
