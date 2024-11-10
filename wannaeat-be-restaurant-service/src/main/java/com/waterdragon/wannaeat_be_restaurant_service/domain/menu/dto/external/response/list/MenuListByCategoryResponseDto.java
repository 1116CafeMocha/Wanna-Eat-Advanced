package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.response.list;

import java.util.List;

import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.response.detail.MenuDetailResponseDto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class MenuListByCategoryResponseDto {

	private String menuCategoryName;
	private List<MenuDetailResponseDto> menuDetailResponseDtos;
}
