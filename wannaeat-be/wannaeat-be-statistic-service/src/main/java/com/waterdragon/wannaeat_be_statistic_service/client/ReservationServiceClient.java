package com.waterdragon.wannaeat_be_statistic_service.client;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.request.list.ReservationListByDateInternalRequestDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.request.list.ReservationListByRangeInternalRequestDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.request.list.ReservationListByUserIdAndDateInternalRequestDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.DailyReservationStatisticInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.ReservationDetailAllInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.list.ReservationListTableNumberInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.global.response.ResponseDto;

@FeignClient(name = "reservation-service")
public interface ReservationServiceClient {

	@PostMapping("/internal/reservations/statistics/range")
	ResponseEntity<ResponseDto<List<ReservationDetailAllInternalResponseDto>>> getListReservationsByRange(
		@RequestBody ReservationListByRangeInternalRequestDto reservationListByRangeInternalRequestDto);

	@PostMapping("/internal/reservations/statistics/date")
	ResponseEntity<ResponseDto<List<ReservationDetailAllInternalResponseDto>>> getListReservationsByDate(
		@RequestBody ReservationListByDateInternalRequestDto reservationListByDateInternalRequestDto);

	@PostMapping("/internal/reservations/statistics/user")
	ResponseEntity<ResponseDto<List<ReservationDetailAllInternalResponseDto>>> getListReservationsByUserIdAndDate(
		@RequestBody ReservationListByUserIdAndDateInternalRequestDto reservationListByUserIdAndDateInternalRequestDto);

	@GetMapping("/internal/reservations/{reservationId}/table")
	ResponseEntity<ResponseDto<ReservationListTableNumberInternalResponseDto>> getReservationTableNumberByReservationId(
		@PathVariable Long reservationId);

	@GetMapping("/internal/reservations/restaurants/{restaurantId}/today")
	ResponseEntity<ResponseDto<DailyReservationStatisticInternalResponseDto>> getDailyReservation(
		@PathVariable(name = "restaurantId") Long restaurantId);
}
