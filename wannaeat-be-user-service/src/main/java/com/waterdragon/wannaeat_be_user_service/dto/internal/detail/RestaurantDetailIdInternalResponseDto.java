package com.waterdragon.wannaeat_be_user_service.dto.internal.detail;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Getter
@SuperBuilder
@NoArgsConstructor
public class RestaurantDetailIdInternalResponseDto extends RestaurantDetailInternalResponseDto {

	private Long restaurantId;

}
