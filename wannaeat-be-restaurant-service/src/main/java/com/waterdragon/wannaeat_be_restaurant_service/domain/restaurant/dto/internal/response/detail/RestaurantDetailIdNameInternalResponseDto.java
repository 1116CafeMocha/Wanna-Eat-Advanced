package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.response.detail;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Getter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantDetailIdNameInternalResponseDto extends RestaurantDetailInternalResponseDto {

	private Long restaurantId;
	private String restaurantName;
}
