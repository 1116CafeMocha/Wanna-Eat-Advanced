package com.waterdragon.wannaeat_be_reservation_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail.UserDetailIdNameInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail.UserDetailRoleInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.response.ResponseDto;

@FeignClient(name = "user-service")
public interface UserServiceClient {

	@GetMapping("/internal/users/{userId}/role")
	ResponseEntity<ResponseDto<UserDetailRoleInternalResponseDto>> getUserRoleByUserId(@PathVariable Long userId);

	@GetMapping("/internal/users/{userId}/validate")
	boolean validateUser(@PathVariable Long userId);

	@GetMapping("/internal/users/{userId}/name")
	ResponseEntity<ResponseDto<UserDetailIdNameInternalResponseDto>> getUserNameByUserId(
		@PathVariable Long userId);
}
