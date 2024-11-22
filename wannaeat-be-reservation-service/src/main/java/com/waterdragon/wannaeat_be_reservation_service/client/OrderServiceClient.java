package com.waterdragon.wannaeat_be_reservation_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "order-service")
public interface OrderServiceClient {

	@GetMapping("/internal/orders/reservations/{reservationId}/validate")
	boolean validateIncompleteOrder(@PathVariable Long reservationId);

}
