package com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.response.list;

import java.util.Map;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Getter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantListMenuNameImageInternalResponseDto {

	private Map<Long, String> menuNames;
	private Map<Long, String> menuImages;

}
