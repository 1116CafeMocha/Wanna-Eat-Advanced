package com.waterdragon.wannaeat_be_socket_service_1.domain.socket.service;

import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.dto.request.OrderRegisterRequestDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.socket.dto.response.ShareDataResponseDto;

public interface SocketService {

	ShareDataResponseDto getShareData(String reservationUrl, Long chatPage, Long chatSize);

	void registerOrder(OrderRegisterRequestDto orderRegisterRequestDto);
}
