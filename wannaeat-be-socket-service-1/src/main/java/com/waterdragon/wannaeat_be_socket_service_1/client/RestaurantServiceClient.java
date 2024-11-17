package com.waterdragon.wannaeat_be_socket_service_1.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.CartMenuDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.RestaurantDetailDepositNameInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.RestaurantDetailIdNameInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.global.response.ResponseDto;

@FeignClient(name = "restaurant-service")
public interface RestaurantServiceClient {

	@GetMapping("/internal/menus/{menuId}/cart")
	ResponseEntity<ResponseDto<CartMenuDetailInternalResponseDto>> getDetailCartMenuById(
		@PathVariable(name = "menuId") Long menuId);

	@GetMapping("/internal/restaurants/{restaurantId}/deposit-name")
	ResponseEntity<ResponseDto<RestaurantDetailDepositNameInternalResponseDto>> getDetailDepositNameById(
		@PathVariable(name = "restaurantId") Long restaurantId);

	@GetMapping("/internal/menus/{menuId}/validate")
	boolean validateMenuByMenuId(@PathVariable Long menuId);

	@GetMapping("/internal/restaurants/{restaurantId}/name")
	ResponseEntity<ResponseDto<RestaurantDetailIdNameInternalResponseDto>> getRestaurantNameByRestaurantId(
		@PathVariable Long restaurantId);

}
