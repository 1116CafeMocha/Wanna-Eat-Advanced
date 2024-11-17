package com.waterdragon.wannaeat_be_socket_service_1.domain.socket.dto.response;

import java.time.LocalDate;
import java.time.LocalTime;

import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.OrderBillListInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.dto.response.CartDetailResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.chatmessage.dto.response.ChatMessageListResponseDto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ShareDataResponseDto {

	private Long restaurantId;
	private String restaurantName;
	private Long reservationId;
	private LocalDate reservationDate;
	private LocalTime reservationStartTime;
	private LocalTime reservationEndTime;
	private ChatMessageListResponseDto chatMessageListResponseDto;
	private CartDetailResponseDto cartDetailResponseDto;
	private OrderBillListInternalResponseDto orderBillListInternalResponseDto;
}