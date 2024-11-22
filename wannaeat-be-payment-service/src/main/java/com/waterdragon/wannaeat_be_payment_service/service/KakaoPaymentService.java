package com.waterdragon.wannaeat_be_payment_service.service;

import com.waterdragon.wannaeat_be_payment_service.dto.request.KakaoPaymentDepositRequestDto;
import com.waterdragon.wannaeat_be_payment_service.dto.request.KakaoPaymentOrderRequestDto;
import com.waterdragon.wannaeat_be_payment_service.dto.response.KakaoPaymentApproveResponseDto;
import com.waterdragon.wannaeat_be_payment_service.dto.response.KakaoPaymentReadyResponseDto;

public interface KakaoPaymentService {

	KakaoPaymentReadyResponseDto kakaoPayReady(KakaoPaymentOrderRequestDto kakaoPaymentOrderRequestDto,
		String paymentId);

	KakaoPaymentReadyResponseDto kakaoPayReady(KakaoPaymentDepositRequestDto kakaoPaymentDepositRequestDto,
		String paymentId);

	void menuPaymentValidCheck(KakaoPaymentOrderRequestDto kakaoPaymentOrderRequestDto);

	KakaoPaymentApproveResponseDto kakaoPayApprove(String tid, String pgToken, String paymentId);

}
