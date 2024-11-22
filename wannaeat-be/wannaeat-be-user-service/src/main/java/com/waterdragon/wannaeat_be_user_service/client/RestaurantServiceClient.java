package com.waterdragon.wannaeat_be_user_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.waterdragon.wannaeat_be_user_service.dto.external.response.ResponseDto;
import com.waterdragon.wannaeat_be_user_service.dto.internal.response.detail.RestaurantDetailIdNameInternalResponseDto;

@FeignClient(name = "restaurant-service")
public interface RestaurantServiceClient {

	@GetMapping("/internal/users/{userId}/restaurant")
	ResponseEntity<ResponseDto<RestaurantDetailIdNameInternalResponseDto>> getDetailRestaurantIdNameByUserId(
		@PathVariable(name = "userId") Long userId);

}