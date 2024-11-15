package com.waterdragon.wannaeat_be_payment_service.client.dto.response;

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
public class ReservationDetailResponseDto {

	private Long reservationId;

	private Long restaurantId;

	private String restaurantName;

	private String restaurantImage;

	private Long userId;

	private String userName;

	private LocalDate reservationDate;

	private LocalTime reservationStartTime;

	private LocalTime reservationEndTime;

	private Integer memberCnt;

	private List<Integer> tableList;

	private LocalDateTime registTime;

	private boolean cancelled;

	private String reservationUrl;
}
