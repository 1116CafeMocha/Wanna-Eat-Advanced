package com.waterdragon.wannaeat_be_payment_service.service;

import com.waterdragon.wannaeat_be_payment_service.dto.request.SsafyPaymentDepositRequestDto;
import com.waterdragon.wannaeat_be_payment_service.dto.request.SsafyPaymentOrderRequestDto;
import com.waterdragon.wannaeat_be_payment_service.dto.response.SsafyPaymentResponseDto;

public interface SsafyPaymentService {

	SsafyPaymentResponseDto ssafyPay(SsafyPaymentOrderRequestDto ssafyPaymentOrderRequestDto, Long userId);

	SsafyPaymentResponseDto ssafyPay(SsafyPaymentDepositRequestDto ssafyPaymentDepositRequestDto, Long userId);
}
