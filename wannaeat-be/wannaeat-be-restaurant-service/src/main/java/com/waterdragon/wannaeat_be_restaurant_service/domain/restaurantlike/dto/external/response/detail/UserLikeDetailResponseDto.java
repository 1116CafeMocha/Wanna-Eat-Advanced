package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.dto.external.response.detail;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class UserLikeDetailResponseDto {

	private Long restaurantId;
	private String restaurantName;
	private String restaurantDescription;

	private String restaurantImageUrl;

	private int userReservationCnt;
}
