package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.request.list;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantListMenuNameImageInternalRequestDto {

	private List<Long> menus;

}
