package com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.response.request.list;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantListMenuNameImageInternalRequestDto {

	private List<Long> menus;

}
