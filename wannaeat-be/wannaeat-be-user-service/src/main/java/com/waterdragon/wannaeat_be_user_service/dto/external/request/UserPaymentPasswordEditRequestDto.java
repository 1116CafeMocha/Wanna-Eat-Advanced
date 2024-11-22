package com.waterdragon.wannaeat_be_user_service.dto.external.request;

import jakarta.validation.constraints.NotEmpty;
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
public class UserPaymentPasswordEditRequestDto {

	@NotEmpty(message = "비밀번호는 필수 입력값입니다.")
	@Size(min = 6, max = 6, message = "결제 비밀번호는 6자리여야 합니다.")
	private String paymentPassword;

}