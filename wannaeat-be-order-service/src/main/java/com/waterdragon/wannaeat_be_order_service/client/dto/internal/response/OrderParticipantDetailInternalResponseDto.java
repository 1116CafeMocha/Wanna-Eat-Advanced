package com.waterdragon.wannaeat_be_order_service.client.dto.internal.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderParticipantDetailInternalResponseDto {

	private Long reservationParticipantId;
	private String reservationParticipantNickname;
}
