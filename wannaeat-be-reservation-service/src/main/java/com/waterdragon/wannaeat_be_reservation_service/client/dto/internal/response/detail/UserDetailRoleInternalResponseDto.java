package com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail;

import com.waterdragon.wannaeat_be_reservation_service.client.enums.Role;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class UserDetailRoleInternalResponseDto {
	private long userId;
	private Role role;
}
