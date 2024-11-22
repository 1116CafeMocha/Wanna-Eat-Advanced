package com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response;

import java.time.LocalDate;
import java.util.Map;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class PeekAndRevenueStatisticResponseDto {

	private Map<String, Long> dayStatistics;

	private Map<String, Long> hourStatistics;

	private double turnoverRate;

	private int averageUsageTime;

	private Long totalRevenue;

	private Map<LocalDate, RevenuePerDayResponseDto> revenues;

}
