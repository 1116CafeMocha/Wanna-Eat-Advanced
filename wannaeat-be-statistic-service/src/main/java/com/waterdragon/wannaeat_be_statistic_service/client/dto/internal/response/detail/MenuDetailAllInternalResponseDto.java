package com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MenuDetailAllInternalResponseDto {

	private Long menuId;

	private String menuCategoryName;

	private String name;

	private int price;

	private String image;

}