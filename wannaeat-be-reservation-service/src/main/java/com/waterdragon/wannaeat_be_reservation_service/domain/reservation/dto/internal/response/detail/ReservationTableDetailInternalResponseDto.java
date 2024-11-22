package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.response.detail;

import java.time.LocalTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReservationTableDetailInternalResponseDto {

	private Long reservationTableId;

	private int tableId;

	private Long reservationId;

	private LocalTime startTime;

	private LocalTime endTime;

}
