package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.external.response.detail;

import java.util.List;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.domain.Size;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class RestaurantStructureDetailResponseDto {

	private Long restaurantId;

	private Size size; // 매장 크기
	private int floorCnt; // 매장 층수

	private List<TableDetailResponseDto> tableDetailResponseDtos;
	private List<ElementDetailResponseDto> elementDetailResponseDtos;
}
