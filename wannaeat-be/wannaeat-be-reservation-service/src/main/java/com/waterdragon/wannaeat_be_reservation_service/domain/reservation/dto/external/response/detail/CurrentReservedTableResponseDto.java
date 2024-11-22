package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.detail;

import java.time.LocalTime;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class CurrentReservedTableResponseDto {

	private Long reservationId;

	private int tableId;

	private LocalTime reservationStartTime;

	private LocalTime reservationEndTime;

}
