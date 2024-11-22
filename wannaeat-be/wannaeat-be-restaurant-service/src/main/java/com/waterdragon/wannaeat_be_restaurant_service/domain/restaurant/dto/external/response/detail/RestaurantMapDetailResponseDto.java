package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.detail;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class RestaurantMapDetailResponseDto {

	private Long restaurantId;
	private String restaurantName;
	private Double latitude;
	private Double longitude;
}
