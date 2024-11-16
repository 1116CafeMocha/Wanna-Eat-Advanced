package com.waterdragon.wannaeat_be_payment_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.waterdragon.wannaeat_be_payment_service.client.dto.request.SsafyPaymentPasswordValidateRequestDto;

import jakarta.validation.Valid;

@FeignClient("user-service")
public interface UserServiceClient {

	@GetMapping("/internal/users/{userId}/validate")
	boolean validateUser(@PathVariable(name = "userId") Long userId);

	@PostMapping("/internal/users/validate-payment-password")
	boolean validatePaymentPassword(
		@Valid @RequestBody SsafyPaymentPasswordValidateRequestDto ssafyPaymentPasswordValidateRequestDto);

}
