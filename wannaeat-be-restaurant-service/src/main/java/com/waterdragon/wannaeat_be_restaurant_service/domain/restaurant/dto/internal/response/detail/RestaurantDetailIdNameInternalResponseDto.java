package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.response.detail;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantDetailIdNameInternalResponseDto {

	private Long userId;
	private Long restaurantId;
	private String restaurantName;
}
