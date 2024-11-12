package com.waterdragon.wannaeat_be_alarm_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;

import com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.response.list.RestaurantListMenuNameImageInternalResponseDto;
import com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.response.request.list.RestaurantListMenuNameImageInternalRequestDto;
import com.waterdragon.wannaeat_be_alarm_service.response.ResponseDto;

@FeignClient(name = "restaurant-service")
public interface RestaurantServiceClient {

	@GetMapping("/internal/restaurants/alarms/menus")
	ResponseEntity<ResponseDto<RestaurantListMenuNameImageInternalResponseDto>> getListMenuNameImageByMenuId(
		RestaurantListMenuNameImageInternalRequestDto restaurantListMenuNameImageInternalRequestDto);

}
