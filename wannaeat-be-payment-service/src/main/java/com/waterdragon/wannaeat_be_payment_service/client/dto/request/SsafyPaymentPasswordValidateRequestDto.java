package com.waterdragon.wannaeat_be_payment_service.client.dto.request;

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
