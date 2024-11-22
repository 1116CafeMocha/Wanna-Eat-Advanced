package com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ReservationCountPerDayResponseDto {

	private Long reserved;

	private int cancelled;

}
