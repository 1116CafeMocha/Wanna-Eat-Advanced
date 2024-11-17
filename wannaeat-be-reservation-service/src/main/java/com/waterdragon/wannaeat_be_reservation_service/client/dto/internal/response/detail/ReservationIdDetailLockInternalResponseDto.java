package com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReservationIdDetailLockInternalResponseDto {

	private Long reservationId;
	private String reservationUrl;
	private Long restaurantId;
}
