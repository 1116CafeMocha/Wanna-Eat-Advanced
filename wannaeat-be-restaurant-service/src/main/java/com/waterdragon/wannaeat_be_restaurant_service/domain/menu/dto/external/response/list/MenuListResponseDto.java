package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.response.list;

import java.util.List;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class MenuListResponseDto {

	private List<MenuListByCategoryResponseDto> menuListByCategoryResponseDtos;
}
