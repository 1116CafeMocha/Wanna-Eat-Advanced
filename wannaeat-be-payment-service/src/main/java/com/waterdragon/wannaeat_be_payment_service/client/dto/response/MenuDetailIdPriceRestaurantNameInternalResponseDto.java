package com.waterdragon.wannaeat_be_payment_service.client.dto.response;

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
