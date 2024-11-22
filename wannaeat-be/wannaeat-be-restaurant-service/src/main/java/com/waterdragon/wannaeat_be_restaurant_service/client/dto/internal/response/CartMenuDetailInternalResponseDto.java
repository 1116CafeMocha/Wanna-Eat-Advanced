package com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CartMenuDetailInternalResponseDto {

	private Long menuId;
	private Long menuCategoryId;
	private String name;
	private int price;
	private String image;
	private Long restaurantId;
}