package com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response;

import java.util.Map;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MenuNameMapInternalResponseDto {

	private Map<Long, String> menuNameMap;
}
