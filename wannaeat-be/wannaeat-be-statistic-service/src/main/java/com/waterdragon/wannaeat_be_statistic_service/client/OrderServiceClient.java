package com.waterdragon.wannaeat_be_statistic_service.client;

import java.util.List;
import java.util.Map;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.request.list.OrderListByReservationIdInternalRequestDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.OrderDetailMenuInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.global.response.ResponseDto;

@FeignClient(name = "order-service")
public interface OrderServiceClient {

	@PostMapping("/internal/orders/reservations")
	ResponseEntity<ResponseDto<Map<Long, List<OrderDetailMenuInternalResponseDto>>>> getListOrderDetailByReservationIds(
		@RequestBody OrderListByReservationIdInternalRequestDto orderListByReservationIdInternalRequestDto
	);

}
