package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.list;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantImageListResponseDto {

	private List<String> restaurantImages;
}
