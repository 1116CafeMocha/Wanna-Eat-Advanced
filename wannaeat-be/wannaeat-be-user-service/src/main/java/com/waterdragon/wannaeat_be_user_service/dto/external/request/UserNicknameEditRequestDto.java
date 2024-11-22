package com.waterdragon.wannaeat_be_user_service.dto.external.request;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserNicknameEditRequestDto {

	@NotEmpty(message = "닉네임은 필수 입력값입니다.")
	@Size(min = 1, max = 8, message = "닉네임은 1자 이상, 8자 이하여야 합니다.")
	private String nickname;
}
