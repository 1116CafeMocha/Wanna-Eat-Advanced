package com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantMerchantIdDetailInternalResponseDto {

	private Long restaurantId;
	private Long  merchantId;
	private Integer depositPerMember;
}
