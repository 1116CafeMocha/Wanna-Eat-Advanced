package com.waterdragon.wannaeat_be_user_service.dto.external.response;

import com.waterdragon.wannaeat_be_user_service.domain.enums.Role;
import com.waterdragon.wannaeat_be_user_service.domain.enums.SocialType;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class UserDetailResponseDto {
	private long userId;

	private String email;

	private String nickname;

	private String phone;

	private Role role;

	private SocialType socialType;

	private String gender;

	private Integer birthYear;

}
