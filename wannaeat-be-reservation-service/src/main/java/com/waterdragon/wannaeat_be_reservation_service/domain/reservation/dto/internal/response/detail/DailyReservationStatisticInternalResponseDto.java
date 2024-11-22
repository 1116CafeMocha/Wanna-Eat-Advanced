package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.response.detail;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DailyReservationStatisticInternalResponseDto {

	private List<ReservationDetailAllInternalResponseDto> reservations;

	private List<Long> pastReservationIds;

	private int totalReservationCount;

	private int pastReservationCount;

	private int visitCount;

}