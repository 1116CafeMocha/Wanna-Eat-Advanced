package com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail;

import java.time.LocalTime;

import com.fasterxml.jackson.annotation.JsonFormat;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class RestaurantDetailQrInfoInternalResponseDto {

	private Long restaurantId;

	private String restaurantName;

	private int minMemberCount;

	private int maxMemberCount;

	@JsonFormat(pattern = "HH:mm")
	private LocalTime openTime;

	@JsonFormat(pattern = "HH:mm")
	private LocalTime closeTime;

	@JsonFormat(pattern = "HH:mm")
	private LocalTime breakStartTime;

	@JsonFormat(pattern = "HH:mm")
	private LocalTime breakEndTime;

}
