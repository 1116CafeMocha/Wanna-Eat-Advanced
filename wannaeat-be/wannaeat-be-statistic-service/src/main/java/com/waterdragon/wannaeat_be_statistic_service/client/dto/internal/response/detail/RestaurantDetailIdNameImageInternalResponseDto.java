package com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Getter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantDetailIdNameImageInternalResponseDto {

	private Long restaurantId;

	private String restaurantName;

	private String categoryName;

	private String image;
}
