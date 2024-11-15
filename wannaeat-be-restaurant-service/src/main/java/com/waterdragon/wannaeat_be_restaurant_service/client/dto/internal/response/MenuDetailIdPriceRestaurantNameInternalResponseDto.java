package com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MenuDetailIdPriceRestaurantNameInternalResponseDto {

	private Long menuId;
	private int menuPrice;

	private String restaurantName;
}
