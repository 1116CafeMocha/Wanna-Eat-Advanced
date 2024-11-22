package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.detail;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class TableDetailResponseDto {

	private int tableId;
	private int assignedSeats;
	private String itemId;
	private String itemType;
	private double x;
	private double y;
	private int floor;
}
