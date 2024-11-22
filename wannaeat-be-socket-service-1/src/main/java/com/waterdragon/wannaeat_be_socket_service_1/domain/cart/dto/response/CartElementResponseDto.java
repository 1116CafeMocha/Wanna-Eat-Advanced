package com.waterdragon.wannaeat_be_socket_service_1.domain.cart.dto.response;

import java.util.Map;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class CartElementResponseDto {

	private Long reservationParticipantId;
	private String reservationParticipantNickname;
	private Map<Long, CartMenuResponseDto> menuInfo;
	private int participantTotalPrice;
}
