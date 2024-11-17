package com.waterdragon.wannaeat_be_user_service.dto.external.request;

import com.waterdragon.wannaeat_be_user_service.domain.enums.Gender;
import com.waterdragon.wannaeat_be_user_service.domain.enums.Role;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserSignupRequestDto {

	@NotEmpty(message = "닉네임은 필수 입력값입니다.")
	@Size(min = 1, max = 8, message = "닉네임은 1자 이상, 8자 이하여야 합니다.")
	private String nickname;

	@NotEmpty(message = "휴대폰 번호는 필수 입력값입니다.")
	@Size(min = 11, max = 11, message = "휴대폰 번호는 11자리여야 합니다.")
	private String phone;

	@NotNull(message = "권한은 필수 입력값입니다.")
	private Role role;

	@NotNull(message = "성별은 필수 입력값입니다.")
	private Gender gender;

	@NotNull(message = "출생년도는 필수 입력값입니다.")
	private Integer birthYear;

}
