package com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response;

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
public class ReservationShareDataDetailInternalResponseDto {

	private Long reservationId;
	private Long restaurantId;
	private LocalDate reservationDate;
	private LocalTime startTime;
	private LocalTime endTime;
}
