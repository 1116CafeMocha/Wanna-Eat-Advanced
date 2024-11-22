package com.waterdragon.wannaeat_be_payment_service.dto.response;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class KakaoPaymentReadyResponseDto {

	private String tid; // 결제 고유번호
	private String next_redirect_mobile_url; // 카카오톡으로 결제 요청 메시지(TMS)를 보내기 위한 사용자 정보 입력화면 Redirect URL (카카오 측 제공)
	private String next_redirect_pc_url; // PC 결제 요청 Redirect URL (카카오 측 제공)
}
