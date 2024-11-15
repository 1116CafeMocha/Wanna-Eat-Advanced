package com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MenuStatisticResponseDto {

	private Long menuId;

	private String menuName;

	private String menuImage;

	private Long orderCnt;

}
