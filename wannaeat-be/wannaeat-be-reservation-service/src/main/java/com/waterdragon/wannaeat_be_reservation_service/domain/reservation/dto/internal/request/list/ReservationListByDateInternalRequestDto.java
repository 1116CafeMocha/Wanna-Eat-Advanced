package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.request.list;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReservationListByDateInternalRequestDto {

	private Long restaurantId;

	private int year;

	private int month;

	private boolean containCancelled;

}