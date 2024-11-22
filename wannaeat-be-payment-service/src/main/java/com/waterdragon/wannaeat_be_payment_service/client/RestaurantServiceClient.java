package com.waterdragon.wannaeat_be_payment_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.waterdragon.wannaeat_be_payment_service.client.dto.request.MenuNameMapInternalRequestDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.MenuDetailIdPriceRestaurantNameInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.MenuNameMapInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.RestaurantDetailDepositNameInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.RestaurantMerchantIdDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.dto.response.ResponseDto;

import jakarta.validation.Valid;

@FeignClient(name = "restaurant-service")
public interface RestaurantServiceClient {

	@GetMapping("/internal/menus/{menuId}/id-price")
	ResponseEntity<ResponseDto<MenuDetailIdPriceRestaurantNameInternalResponseDto>> getDetailMenuIdPriceById(
		@PathVariable(name = "menuId") Long menuId);

	@PostMapping("/internal/menus/name-map")
	ResponseEntity<ResponseDto<MenuNameMapInternalResponseDto>> getMapMenuNameByIds(
		@Valid @RequestBody MenuNameMapInternalRequestDto menuNameMapInternalRequestDto);

	@GetMapping("/internal/restaurants/{restaurantId}/deposit-name")
	ResponseEntity<ResponseDto<RestaurantDetailDepositNameInternalResponseDto>> getDetailDepositNameById(
		@PathVariable(name = "restaurantId") Long restaurantId);

	@GetMapping("/internal/restaurants/{restaurantId}/merchant-id")
	ResponseEntity<ResponseDto<RestaurantMerchantIdDetailInternalResponseDto>> getDetailRestaurantMerchantIdById(
		@PathVariable(name = "restaurantId") Long restaurantId);
}
