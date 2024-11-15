package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.request.list;

import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReservationListByRangeInternalRequestDto {

	private Long restaurantId;

	private LocalDate startDate;

	private LocalDate endDate;

}