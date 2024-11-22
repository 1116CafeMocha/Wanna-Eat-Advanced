package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.request.detail;

import java.time.LocalTime;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class RestaurantDetailTimeInternalResponseDto {

	private Long restaurantId;

	private LocalTime openTime;

	private LocalTime closeTime;

	private LocalTime breakStartTime;

	private LocalTime breakEndTime;

}
