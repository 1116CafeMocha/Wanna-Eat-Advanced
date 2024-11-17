package com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.request;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Set;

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
