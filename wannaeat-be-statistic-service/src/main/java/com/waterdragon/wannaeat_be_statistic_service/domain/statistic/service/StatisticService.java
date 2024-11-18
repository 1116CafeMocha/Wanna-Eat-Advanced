package com.waterdragon.wannaeat_be_statistic_service.domain.statistic.service;

import java.util.List;

import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.DailyStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.MainStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.PeekStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.ReservationCountStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.RevenueStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.UserRestaurantVisitStatisticResponseDto;

public interface StatisticService {

	MainStatisticResponseDto getStatisticsByMain(Long restaurantId, boolean isWeb);

	PeekStatisticResponseDto getStatisticsByPeek(Long restaurantId, int year, int month);

	RevenueStatisticResponseDto getStatisticsByRevenue(Long restaurantId, int year, int month);

	ReservationCountStatisticResponseDto getReservationCountStatistics(Long restaurantId, int year, int month);

	List<UserRestaurantVisitStatisticResponseDto> getRestaurantVisitStatisticsByUserId(Long userId);

	void validateUserRoleByUserId(Long userId);

	Long getRestaurantIdByUserId(Long userId);

	DailyStatisticResponseDto getDailyStatistics(Long restaurantId);
}
