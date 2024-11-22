package com.waterdragon.wannaeat_be_payment_service.client.dto.response;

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
	private Long merchantId;
	private Integer depositPerMember;
}
