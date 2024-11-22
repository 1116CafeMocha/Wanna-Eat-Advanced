package com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantDetailIdNameInternalResponseDto {

	private Long userId;
	private Long restaurantId;
	private String restaurantName;
}
