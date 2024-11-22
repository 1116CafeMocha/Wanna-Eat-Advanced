package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.external.response.detail;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class MenuDetailResponseDto {

	private Long menuId;
	private String menuName;
	private int menuPrice;
	private String menuImage;
	private String menuDescription;
}
