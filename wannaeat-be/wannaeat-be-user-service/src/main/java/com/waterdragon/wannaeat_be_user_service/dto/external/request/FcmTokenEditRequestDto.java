package com.waterdragon.wannaeat_be_user_service.dto.external.request;

import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FcmTokenEditRequestDto {

	@NotEmpty(message = "토큰은 필수 입력값입니다.")
	private String fcmToken;
	;
}
