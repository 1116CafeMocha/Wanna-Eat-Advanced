package com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReservationReservationParticipantInternalResponseDto {

	private Long reservationId;
	private String reservationUrl;
	private Long restaurantId;

	private Long reservationParticipantId;
	private String reservationParticipantNickname;
}
