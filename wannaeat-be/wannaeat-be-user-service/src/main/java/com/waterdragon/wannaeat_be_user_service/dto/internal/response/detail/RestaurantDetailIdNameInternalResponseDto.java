package com.waterdragon.wannaeat_be_user_service.dto.internal.response.detail;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Getter
@SuperBuilder
@NoArgsConstructor
public class RestaurantDetailIdNameInternalResponseDto extends RestaurantDetailInternalResponseDto {

	private Long restaurantId;
	private String restaurantName;

}
