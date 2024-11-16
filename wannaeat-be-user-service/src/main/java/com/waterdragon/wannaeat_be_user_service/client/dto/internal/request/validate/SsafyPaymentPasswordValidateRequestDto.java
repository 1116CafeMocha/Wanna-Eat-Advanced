package com.waterdragon.wannaeat_be_user_service.client.dto.internal.request.validate;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SsafyPaymentPasswordValidateRequestDto {

	private Long userId;
	private String userPassword;
}
