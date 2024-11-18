package com.waterdragon.wannaeat_be_statistic_service.domain.statistic.controller;

import java.time.LocalDate;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_statistic_service.client.UserServiceClient;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.DailyStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.MainStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.PeekAndRevenueStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.PeekStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.ReservationCountStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.RevenueStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.UserRestaurantVisitStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.service.StatisticService;
import com.waterdragon.wannaeat_be_statistic_service.global.exception.error.InvalidFilterTimeSequenceException;
import com.waterdragon.wannaeat_be_statistic_service.global.response.ResponseDto;

import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class StatisticController {

	private final StatisticService statisticService;
	private final UserServiceClient userServiceClient;

	/**
	 * 웹 식당 메인 통계 조회 API
	 *
	 * @return 웹 메인 통계 정보
	 */
	@Operation(summary = "웹 식당 메인 통계 조회 API")
	@GetMapping("/statistics/restaurants/web")
	public ResponseEntity<ResponseDto<MainStatisticResponseDto>> getWebStatisticsByMain(
		@RequestHeader(name = "userId") Long userId) {

		statisticService.validateUserRoleByUserId(userId);
		Long restaurantId = statisticService.getRestaurantIdByUserId(userId);

		MainStatisticResponseDto mainStatisticResponseDto = statisticService.getStatisticsByMain(restaurantId, true);
		ResponseDto<MainStatisticResponseDto> responseDto = ResponseDto.<MainStatisticResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("메인 통계 데이터.")
			.data(mainStatisticResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 앱 식당 메인 통계 조회 API
	 *
	 * @return 앱 메인 통계 정보
	 */
	@Operation(summary = "앱 식당 메인 통계 조회 API")
	@GetMapping("/statistics/restaurants")
	public ResponseEntity<ResponseDto<MainStatisticResponseDto>> getStatisticsByMain(
		@RequestHeader(name = "userId") Long userId) {

		statisticService.validateUserRoleByUserId(userId);
		Long restaurantId = statisticService.getRestaurantIdByUserId(userId);

		MainStatisticResponseDto mainStatisticResponseDto = statisticService.getStatisticsByMain(restaurantId, false);
		ResponseDto<MainStatisticResponseDto> responseDto = ResponseDto.<MainStatisticResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("메인 통계 데이터.")
			.data(mainStatisticResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 웹 금일 통계 조회 API
	 *
	 * @return 웹 금일 통계 정보
	 */
	@Operation(summary = "웹 금일 통계 조회 API")
	@GetMapping("/statistics/restaurants/today")
	public ResponseEntity<ResponseDto<DailyStatisticResponseDto>> getDailyStatistics(
		@RequestHeader(name = "userId") Long userId) {

		statisticService.validateUserRoleByUserId(userId);
		Long restaurantId = statisticService.getRestaurantIdByUserId(userId);

		DailyStatisticResponseDto dailyStatisticResponseDto = statisticService.getDailyStatistics(restaurantId);
		ResponseDto<DailyStatisticResponseDto> responseDto = ResponseDto.<DailyStatisticResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("금일 통계 데이터.")
			.data(dailyStatisticResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 월별 피크 통계를 조회하는 API
	 *
	 * @param year 검색 연도
	 * @param month 검색 월
	 * @return 월별 피크 통계
	 */
	@Operation(summary = "월별 피크 통계 조회 API")
	@GetMapping("/statistics/restaurants/peek")
	public ResponseEntity<ResponseDto<PeekStatisticResponseDto>> getStatisticsByPeek(@RequestParam("year") int year,
		@RequestParam("month") int month, @RequestHeader(name = "userId") Long userId) {

		statisticService.validateUserRoleByUserId(userId);
		Long restaurantId = statisticService.getRestaurantIdByUserId(userId);

		LocalDate currentDate = LocalDate.now();

		// 입력받은 year와 month를 LocalDate로 변환 (해당 월의 1일로 설정)
		LocalDate inputDate = LocalDate.of(year, month, 1);

		// 입력 날짜가 현재 연월보다 미래인지 확인
		if (inputDate.isAfter(currentDate.withDayOfMonth(1))) {
			throw new InvalidFilterTimeSequenceException("검색 연월은 현재보다 뒤일 수 없습니다.");
		}

		PeekStatisticResponseDto peekStatisticResponseDto = statisticService.getStatisticsByPeek(restaurantId, year,
			month);
		ResponseDto<PeekStatisticResponseDto> responseDto = ResponseDto.<PeekStatisticResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("월별 피크 통계 데이터.")
			.data(peekStatisticResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 월별 매출 통계를 조회하는 API
	 *
	 * @param year 검색 연도
	 * @param month 검색 월
	 * @return 월별 매출 통계
	 */
	@Operation(summary = "월별 매출 통계 조회 API")
	@GetMapping("/statistics/restaurants/revenue")
	public ResponseEntity<ResponseDto<RevenueStatisticResponseDto>> getStatisticsByRevenue(
		@RequestParam("year") int year,
		@RequestParam("month") int month,
		@RequestHeader(name = "userId") Long userId) {

		statisticService.validateUserRoleByUserId(userId);
		Long restaurantId = statisticService.getRestaurantIdByUserId(userId);

		LocalDate currentDate = LocalDate.now();

		// 입력받은 year와 month를 LocalDate로 변환 (해당 월의 1일로 설정)
		LocalDate inputDate = LocalDate.of(year, month, 1);

		// 입력 날짜가 현재 연월보다 미래인지 확인
		if (inputDate.isAfter(currentDate.withDayOfMonth(1))) {
			throw new InvalidFilterTimeSequenceException("검색 연월은 현재보다 뒤일 수 없습니다.");
		}

		RevenueStatisticResponseDto revenueStatisticResponseDto = statisticService.getStatisticsByRevenue(restaurantId,
			year, month);
		ResponseDto<RevenueStatisticResponseDto> responseDto = ResponseDto.<RevenueStatisticResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("월별 매출 통계 데이터.")
			.data(revenueStatisticResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 월별 피크, 매출 통계를 조회하는 API
	 *
	 * @param year 검색 연도
	 * @param month 검색 월
	 * @return 월별 매출 통계
	 */
	@Operation(summary = "월별 피크, 매출 통계 조회 API")
	@GetMapping("/statistics/restaurants/month")
	public ResponseEntity<ResponseDto<PeekAndRevenueStatisticResponseDto>> getStatisticsByPeekAndRevenue(
		@RequestParam("year") int year,
		@RequestParam("month") int month,
		@RequestHeader(name = "userId") Long userId) {

		statisticService.validateUserRoleByUserId(userId);
		Long restaurantId = statisticService.getRestaurantIdByUserId(userId);

		LocalDate currentDate = LocalDate.now();

		// 입력받은 year와 month를 LocalDate로 변환 (해당 월의 1일로 설정)
		LocalDate inputDate = LocalDate.of(year, month, 1);

		// 입력 날짜가 현재 연월보다 미래인지 확인
		if (inputDate.isAfter(currentDate.withDayOfMonth(1))) {
			throw new InvalidFilterTimeSequenceException("검색 연월은 현재보다 뒤일 수 없습니다.");
		}

		PeekStatisticResponseDto peekStatistic = statisticService.getStatisticsByPeek(restaurantId, year,
			month);

		RevenueStatisticResponseDto revenueStatistic = statisticService.getStatisticsByRevenue(restaurantId,
			year, month);

		PeekAndRevenueStatisticResponseDto peekAndRevenueStatisticResponseDto = PeekAndRevenueStatisticResponseDto.builder()
			.dayStatistics(peekStatistic.getDayStatistics())
			.hourStatistics(peekStatistic.getHourStatistics())
			.turnoverRate(peekStatistic.getTurnoverRate())
			.averageUsageTime(peekStatistic.getAverageUsageTime())
			.totalRevenue(revenueStatistic.getTotalRevenue())
			.revenues(revenueStatistic.getRevenues())
			.build();

		ResponseDto<PeekAndRevenueStatisticResponseDto> responseDto = ResponseDto.<PeekAndRevenueStatisticResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("월별 피크, 매출 통계 데이터.")
			.data(peekAndRevenueStatisticResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 월별 예약 수 통계를 조회하는 API
	 *
	 * @param year 검색 연도
	 * @param month 검색 월
	 * @return 월별 예약 수 통계
	 */
	@Operation(summary = "월별 예약 수 통계 조회 API")
	@GetMapping("/statistics/restaurants/reservation-count")
	public ResponseEntity<ResponseDto<ReservationCountStatisticResponseDto>> getReservationCountStatistics(
		@RequestParam("year") int year,
		@RequestParam("month") int month,
		@RequestHeader(name = "userId") Long userId) {

		statisticService.validateUserRoleByUserId(userId);
		Long restaurantId = statisticService.getRestaurantIdByUserId(userId);

		LocalDate currentDate = LocalDate.now();

		// 입력받은 year와 month를 LocalDate로 변환 (해당 월의 1일로 설정)
		LocalDate inputDate = LocalDate.of(year, month, 1);

		// 입력 날짜가 현재 연월보다 미래인지 확인
		if (inputDate.isAfter(currentDate.withDayOfMonth(1))) {
			throw new InvalidFilterTimeSequenceException("검색 연월은 현재보다 뒤일 수 없습니다.");
		}

		ReservationCountStatisticResponseDto reservationCountStatisticResponseDto = statisticService.getReservationCountStatistics(
			restaurantId, year, month);
		ResponseDto<ReservationCountStatisticResponseDto> responseDto = ResponseDto.<ReservationCountStatisticResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("월별 예약 수 통계 데이터.")
			.data(reservationCountStatisticResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 고객별 많이 방문한 식당 목록 조회 API
	 * @param userId 사용자 id
	 * @return 고객별 식당 방문 수 통계
	 */
	@Operation(summary = "고객별 많이 방문한 식당 목록 조회 API")
	@GetMapping("/statistics/users/reservations")
	public ResponseEntity<ResponseDto<List<UserRestaurantVisitStatisticResponseDto>>> getRestaurantVisitStatisticsByUser(
		@RequestHeader(name = "userId") Long userId
	) {
		userServiceClient.validateUser(userId);

		List<UserRestaurantVisitStatisticResponseDto> userRestaurantVisitStatisticResponseDto = statisticService.getRestaurantVisitStatisticsByUserId(
			userId);
		ResponseDto<List<UserRestaurantVisitStatisticResponseDto>> responseDto = ResponseDto.<List<UserRestaurantVisitStatisticResponseDto>>builder()
			.status(HttpStatus.OK.value())
			.message("가장 많이 방문한 식당 목록.")
			.data(userRestaurantVisitStatisticResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

}
