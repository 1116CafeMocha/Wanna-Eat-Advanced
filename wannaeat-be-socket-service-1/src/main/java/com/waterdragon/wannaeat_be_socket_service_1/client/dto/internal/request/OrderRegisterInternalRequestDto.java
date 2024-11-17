package com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderRegisterInternalRequestDto {

	private Long reservationId;
	private Long reservationParticipantId;
	private Long menuId;
	private int totalCnt;
	private boolean prepareRequest;
}
