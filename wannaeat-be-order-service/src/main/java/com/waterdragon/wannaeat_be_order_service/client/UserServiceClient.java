package com.waterdragon.wannaeat_be_order_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.UserDetailIdNameInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.dto.response.ResponseDto;

@FeignClient("user-service")
public interface UserServiceClient {

	@GetMapping("/internal/users/{userId}/validate")
	boolean validateUser(@PathVariable(name = "userId") Long userId);

	@GetMapping("/internal/users/{userId}/name")
	ResponseEntity<ResponseDto<UserDetailIdNameInternalResponseDto>> getUserNameByUserId(
		@PathVariable(name = "userId") Long userId);
}