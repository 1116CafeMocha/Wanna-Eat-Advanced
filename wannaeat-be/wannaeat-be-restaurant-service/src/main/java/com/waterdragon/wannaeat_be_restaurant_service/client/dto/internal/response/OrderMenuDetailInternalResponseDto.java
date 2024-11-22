package com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderMenuDetailInternalResponseDto {

	private Long menuId;
	private String name;
	private String image;
	private int price;
}