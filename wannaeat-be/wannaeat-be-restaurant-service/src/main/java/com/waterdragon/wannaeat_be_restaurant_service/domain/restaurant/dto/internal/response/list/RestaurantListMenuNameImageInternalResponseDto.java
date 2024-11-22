package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.response.list;

import java.util.Map;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantListMenuNameImageInternalResponseDto {

	private Map<Long, String> menuNames;
	private Map<Long, String> menuImages;

}
