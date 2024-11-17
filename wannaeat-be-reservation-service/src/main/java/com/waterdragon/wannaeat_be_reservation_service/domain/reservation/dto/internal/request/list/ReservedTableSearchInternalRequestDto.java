package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.request.list;

import java.time.LocalDate;
import java.time.LocalTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.ToString;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@ToString
public class ReservedTableSearchInternalRequestDto {

	private Long restaurantId;

	private LocalDate reservationDate;

	private LocalTime startTime;

	private LocalTime endTime;
}
