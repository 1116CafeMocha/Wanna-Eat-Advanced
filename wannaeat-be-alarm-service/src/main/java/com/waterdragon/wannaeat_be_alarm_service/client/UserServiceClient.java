package com.waterdragon.wannaeat_be_alarm_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.response.detail.UserDetailFcmInternalResponseDto;
import com.waterdragon.wannaeat_be_alarm_service.response.ResponseDto;

@FeignClient(name = "user-service")
public interface UserServiceClient {

	@GetMapping("internal/users/{userId}/fcm")
	ResponseEntity<ResponseDto<UserDetailFcmInternalResponseDto>> getUserFcmByUserId(@PathVariable Long userId);

}
