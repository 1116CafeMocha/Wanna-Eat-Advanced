package com.waterdragon.wannaeat_be_user_service.dto.external.request;

import com.waterdragon.wannaeat_be_user_service.domain.enums.SocialType;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PhoneCodeVerifyRequestDto {

	@NotNull(message = "가입 플랫폼은 널일 수 없습니다.")
	private SocialType socialType;

	@NotEmpty(message = "휴대폰 번호는 필수 입력값입니다.")
	@Size(min = 11, max = 11, message = "휴대폰 번호는 11자리여야 합니다.")
	private String phone;

	@NotEmpty(message = "인증코드는 필수 입력값입니다.")
	@Size(min = 6, max = 6, message = "인증코드는 6자리여야 합니다.")
	private String code;
}
