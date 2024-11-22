package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.detail;

import java.time.LocalDate;
import java.time.LocalTime;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class RecentReservationResponseDto {

	private String status;

	private Long reservationId;

	private String restaurantName;

	private LocalDate reservationDate;

	private LocalTime reservationStartTime;

	private LocalTime reservationEndTime;

	private Integer memberCnt;

}
