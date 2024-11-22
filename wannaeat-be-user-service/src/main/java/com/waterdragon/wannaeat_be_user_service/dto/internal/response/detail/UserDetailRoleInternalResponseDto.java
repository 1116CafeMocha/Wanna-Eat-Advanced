package com.waterdragon.wannaeat_be_user_service.dto.internal.response.detail;

import com.waterdragon.wannaeat_be_user_service.domain.enums.Role;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder

public class UserDetailRoleInternalResponseDto {

	private Long userId;
	private Role role;
}
