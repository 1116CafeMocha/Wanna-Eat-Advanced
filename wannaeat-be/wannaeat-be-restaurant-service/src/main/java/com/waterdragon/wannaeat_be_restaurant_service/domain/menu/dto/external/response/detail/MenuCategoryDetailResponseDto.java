package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.response.detail;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class MenuCategoryDetailResponseDto {

	private Long menuCategoryId;
	private String menuCategoryName;
}
