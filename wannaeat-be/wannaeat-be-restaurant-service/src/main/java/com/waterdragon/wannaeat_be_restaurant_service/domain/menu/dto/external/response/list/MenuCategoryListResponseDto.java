package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.response.list;

import java.util.List;

import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.response.detail.MenuCategoryDetailResponseDto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class MenuCategoryListResponseDto {

	List<MenuCategoryDetailResponseDto> menuCategories;
}
