package com.waterdragon.wannaeat_be_order_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.MenuDetailNameInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.client.dto.internal.response.OrderMenuDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_order_service.dto.response.ResponseDto;

@FeignClient("restaurant-service")
public interface RestaurantServiceClient {

	@GetMapping("/internal/menus/{menuId}")
	ResponseEntity<ResponseDto<MenuDetailNameInternalResponseDto>> getMenuNameByMenuId(
		@PathVariable(name = "menuId") Long menuId);

	@GetMapping("/internal/menus/{menuId}/order")
	ResponseEntity<ResponseDto<OrderMenuDetailInternalResponseDto>> getDetailOrderMenuById(
		@PathVariable(name = "menuId") Long menuId);
}
