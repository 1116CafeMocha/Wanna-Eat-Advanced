package com.waterdragon.wannaeat_be_statistic_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.request.list.UserListGenderAndAgeStatisticInternalRequestDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.UserDetailRoleInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.list.UserListGenderAndAgeStatisticInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.global.response.ResponseDto;

@FeignClient(name = "user-service")
public interface UserServiceClient {

	@GetMapping("/internal/users/{userId}/role")
	ResponseEntity<ResponseDto<UserDetailRoleInternalResponseDto>> getUserRoleByUserId(@PathVariable Long userId);

	@GetMapping("/internal/users/{userId}/validate")
	boolean validateUser(@PathVariable Long userId);

	@PostMapping("/internal/users/statistics/info")
	ResponseEntity<ResponseDto<UserListGenderAndAgeStatisticInternalResponseDto>> getUserGenderAndAgesByUserIds(
		@RequestBody UserListGenderAndAgeStatisticInternalRequestDto userListGenderAndAgeStatisticInternalRequestDto);
}
