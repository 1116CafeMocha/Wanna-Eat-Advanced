package com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.request;

import java.util.Set;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class MenuNameMapInternalRequestDto {

	private Set<Long> menuIds;
}
