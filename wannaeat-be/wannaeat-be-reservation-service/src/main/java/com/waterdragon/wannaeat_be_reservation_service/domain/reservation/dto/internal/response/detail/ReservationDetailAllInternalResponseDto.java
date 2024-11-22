package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.response.detail;

import java.time.LocalDate;
import java.time.LocalTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReservationDetailAllInternalResponseDto {

	private Long restaurantId;

	private Long reservationId;

	private Long userId;

	private LocalDate reservationDate;

	private LocalTime startTime;

	private LocalTime endTime;

	private int memberCnt;

	private boolean cancelled;

}