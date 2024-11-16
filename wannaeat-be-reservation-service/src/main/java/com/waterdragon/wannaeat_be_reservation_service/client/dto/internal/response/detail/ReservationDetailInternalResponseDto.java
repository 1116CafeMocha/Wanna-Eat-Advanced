package com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ReservationDetailInternalResponseDto {

	private Long reservationId;
	private Long restaurantId;
	private Long userId;
	private LocalDate reservationDate;
	private LocalTime startTime;
	private LocalTime endTime;
	private int memberCnt;
	private String reservationUrl;
	private LocalDateTime registTime = LocalDateTime.now();
	private boolean cancelled = false;

	private List<Integer> tableIds;
}
