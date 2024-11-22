package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.detail;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
public class ReservationCountResponseDto {

	private int day;
	private long count;

}
