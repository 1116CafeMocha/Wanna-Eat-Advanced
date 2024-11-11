package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class UrlValidationResponseDto {

	private Long reservationId;
	private Long reservationParticipantId;
	private String reservationParticipantNickname;
}
