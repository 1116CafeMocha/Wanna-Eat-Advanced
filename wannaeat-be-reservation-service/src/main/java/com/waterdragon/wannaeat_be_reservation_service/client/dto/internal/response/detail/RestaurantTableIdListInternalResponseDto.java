package com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail;

import java.util.List;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class RestaurantTableIdListInternalResponseDto {

	private List<Integer> restaurantTableIdList;

}
