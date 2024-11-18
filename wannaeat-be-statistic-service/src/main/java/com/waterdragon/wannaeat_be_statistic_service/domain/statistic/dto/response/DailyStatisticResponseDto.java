package com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response;

import java.util.List;
import java.util.Map;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class DailyStatisticResponseDto {

	private int totalReservationCount;

	private int pastReservationCount;

	private int visitCount;

	private int revenue;

}
