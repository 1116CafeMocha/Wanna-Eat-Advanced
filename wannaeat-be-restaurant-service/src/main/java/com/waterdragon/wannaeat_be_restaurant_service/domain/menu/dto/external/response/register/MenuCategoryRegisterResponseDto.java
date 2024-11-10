package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.response.register;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class MenuCategoryRegisterResponseDto {

	private String menuCategoryName;
	private Long restaurantId;
}
