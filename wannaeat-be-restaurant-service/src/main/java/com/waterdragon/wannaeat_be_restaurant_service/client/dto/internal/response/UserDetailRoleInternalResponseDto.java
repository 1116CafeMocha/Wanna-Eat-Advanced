package com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response;

import com.waterdragon.wannaeat_be_restaurant_service.client.enums.Role;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class UserDetailRoleInternalResponseDto {
	private long userId;
	private Role role;
}
