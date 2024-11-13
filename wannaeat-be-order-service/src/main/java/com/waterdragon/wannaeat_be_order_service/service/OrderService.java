package com.waterdragon.wannaeat_be_order_service.service;

import com.waterdragon.wannaeat_be_order_service.dto.request.OrderServeRequestDto;
import com.waterdragon.wannaeat_be_order_service.dto.response.ManagerReservationDetailResponseDto;
import com.waterdragon.wannaeat_be_order_service.dto.response.OrderServeResponseDto;

public interface OrderService {

	OrderServeResponseDto serveOrder(Long reservationId, OrderServeRequestDto orderServeRequestDto);

	ManagerReservationDetailResponseDto getReservationListByManager(Long reservationId);
}
