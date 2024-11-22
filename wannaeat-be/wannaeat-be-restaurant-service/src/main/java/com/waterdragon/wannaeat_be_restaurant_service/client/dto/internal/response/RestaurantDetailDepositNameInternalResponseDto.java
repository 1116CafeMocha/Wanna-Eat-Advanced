package com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantDetailDepositNameInternalResponseDto {

	private Long restaurantId;
	private int depositPerMember;
	private String restaurantName;
}
