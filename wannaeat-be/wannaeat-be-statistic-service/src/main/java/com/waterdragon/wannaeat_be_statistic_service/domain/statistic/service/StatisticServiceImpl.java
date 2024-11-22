package com.waterdragon.wannaeat_be_statistic_service.domain.statistic.service;

import java.time.DayOfWeek;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.Year;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutionException;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.waterdragon.wannaeat_be_statistic_service.client.OrderServiceClient;
import com.waterdragon.wannaeat_be_statistic_service.client.ReservationServiceClient;
import com.waterdragon.wannaeat_be_statistic_service.client.RestaurantServiceClient;
import com.waterdragon.wannaeat_be_statistic_service.client.UserServiceClient;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.request.list.OrderListByReservationIdInternalRequestDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.request.list.ReservationListByDateInternalRequestDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.request.list.ReservationListByRangeInternalRequestDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.request.list.ReservationListByUserIdAndDateInternalRequestDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.request.list.UserListGenderAndAgeStatisticInternalRequestDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.DailyReservationStatisticInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.MenuDetailAllInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.OrderDetailMenuInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.ReservationDetailAllInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.RestaurantDetailIdNameImageInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.RestaurantDetailIdNameInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.RestaurantDetailTimeInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail.UserDetailRoleInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.list.UserListGenderAndAgeStatisticInternalResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.client.enums.Role;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.DailyStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.MainStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.MenuStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.PeekStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.ReservationCountPerDayResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.ReservationCountStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.RevenuePerDayResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.RevenueStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.domain.statistic.dto.response.UserRestaurantVisitStatisticResponseDto;
import com.waterdragon.wannaeat_be_statistic_service.global.exception.error.NotAuthorizedException;
import com.waterdragon.wannaeat_be_statistic_service.global.exception.error.RestaurantNotFoundException;
import com.waterdragon.wannaeat_be_statistic_service.global.exception.error.RestaurantStructureNotFoundException;
import com.waterdragon.wannaeat_be_statistic_service.global.exception.error.UserNotFoundException;
import com.waterdragon.wannaeat_be_statistic_service.global.response.ResponseDto;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class StatisticServiceImpl implements StatisticService {

	private final RestaurantServiceClient restaurantServiceClient;
	private final UserServiceClient userServiceClient;
	private final ReservationServiceClient reservationServiceClient;
	private final OrderServiceClient orderServiceClient;

	/**
	 * 메인 통계를 리턴하는 메소드
	 *
	 * @param restaurantId 식당 정보
	 * @return 메인 통계
	 */
	@Override
	public MainStatisticResponseDto getStatisticsByMain(Long restaurantId, boolean isWeb) {
		LocalDate endDate = LocalDate.now().withDayOfMonth(1).minusDays(1);  // 이번 달 제외한 저번 달의 마지막 날
		LocalDate startDate = endDate.minusMonths(11).withDayOfMonth(1);

		ReservationListByRangeInternalRequestDto requestDto = ReservationListByRangeInternalRequestDto
			.builder()
			.restaurantId(restaurantId)
			.startDate(startDate)
			.endDate(endDate)
			.build();
		List<ReservationDetailAllInternalResponseDto> reservations = getReservationDto(
			reservationServiceClient.getListReservationsByRange(requestDto));

		Map<Integer, Long> monthStatistics = getMonthlyStatsByMonths(reservations);
		Map<String, Long> dayStatistics = getDayOfWeekStatsByMonths(reservations);
		Map<String, Long> hourStatistics = getHourlyStatsByMonths(restaurantId, reservations);

		int limit = (isWeb) ? 5 : 3;
		if (!monthStatistics.isEmpty()) {
			monthStatistics = filterTopByValueByIntegerMap(monthStatistics, limit);
		}
		if (!dayStatistics.isEmpty()) {
			dayStatistics = filterTopByValueByStringMap(dayStatistics, limit);
		}
		if (!hourStatistics.isEmpty()) {
			hourStatistics = filterTopByValueByStringMap(hourStatistics, limit);
		}

		Map<String, Long> revenues = getRevenueByLastFiveDays(restaurantId);
		List<MenuStatisticResponseDto> menuStatistics = getPopularMenusByLastThreeMonths(restaurantId);

		Map<Long, List<OrderDetailMenuInternalResponseDto>> orders = getOrdersByReservations(reservations);
		Integer menuTotalSales = orders.values().stream()
			.flatMap(List::stream)
			.mapToInt(OrderDetailMenuInternalResponseDto::getTotalCnt)
			.sum(); // 모든 값을 합산

		List<MenuStatisticResponseDto> topMenuStatistics = getTop3PopularMenus(menuStatistics);

		List<MenuStatisticResponseDto> bottomMenuStatistics = getBottom3PopularMenus(menuStatistics);

		Map<String, Integer> genderStatics = null;
		Map<String, Integer> ageStatics = null;
		Map<Integer, Integer> reservationGroupStatistics = null;

		if (isWeb) {

			UserListGenderAndAgeStatisticInternalResponseDto userStaticInfos = getUserInfosByReservations(reservations);
			genderStatics = userStaticInfos.getGenderStatistics();
			ageStatics = convertAgesByUserAgeInfos(userStaticInfos.getAgeStatistics());
			reservationGroupStatistics = filterTop5MemberGroupByReservations(reservations);

		}

		return MainStatisticResponseDto.builder()
			.monthStatistics(monthStatistics)
			.dayStatistics(dayStatistics)
			.hourStatistics(hourStatistics)
			.revenues(revenues)
			.menuTotalSales(menuTotalSales)
			.topMenuStatistics(topMenuStatistics)
			.bottomMenuStatistics(bottomMenuStatistics)
			.genderStatics(genderStatics)
			.ageStatistics(ageStatics)
			.reservationGroupStatistics(reservationGroupStatistics)
			.build();
	}

	/**
	 * 월별 피크 통계를 리턴하는 메소드
	 *
	 * @param restaurantId 식당 정보
	 * @param year 검색 연도
	 * @param month 검색 월
	 * @return 월별 피크 통계
	 */
	@Override
	public PeekStatisticResponseDto getStatisticsByPeek(Long restaurantId, int year, int month) {
		ReservationListByDateInternalRequestDto requestDto = ReservationListByDateInternalRequestDto.builder()
			.restaurantId(restaurantId)
			.year(year)
			.month(month)
			.containCancelled(false)
			.build();
		List<ReservationDetailAllInternalResponseDto> reservations = getReservationDto(
			reservationServiceClient.getListReservationsByDate(requestDto));

		CompletableFuture<Map<String, Long>> dayStatsFuture = CompletableFuture.supplyAsync(
			() -> getDayOfWeekStatsByMonths(reservations));
		CompletableFuture<Map<String, Long>> hourStatsFuture = CompletableFuture.supplyAsync(
			() -> getHourlyStatsByMonths(restaurantId, reservations));
		CompletableFuture<Double> turnoverRateFuture = CompletableFuture.supplyAsync(
			() -> getTurnoverRate(restaurantId, reservations));
		CompletableFuture<Integer> averageUsageTimeFuture = CompletableFuture.supplyAsync(
			() -> getAverageUsageTime(reservations));

		try {
			Map<String, Long> dayStatistics = dayStatsFuture.get();
			Map<String, Long> hourStatistics = hourStatsFuture.get();
			double turnoverRate = turnoverRateFuture.get();
			int averageUsageTime = averageUsageTimeFuture.get();

			return PeekStatisticResponseDto.builder()
				.dayStatistics(dayStatistics)
				.hourStatistics(hourStatistics)
				.turnoverRate(turnoverRate)
				.averageUsageTime(averageUsageTime)
				.build();
		} catch (InterruptedException | ExecutionException e) {
			throw new RuntimeException("Failed to compute statistics", e);
		}
	}

	/**
	 * 월별 매출 통계를 리턴하는 메소드
	 *
	 * @param restaurantId 식당 정보
	 * @param year 검색 연도
	 * @param month 검색 월
	 * @return 월별 매출 통계
	 */
	@Override
	public RevenueStatisticResponseDto getStatisticsByRevenue(Long restaurantId, int year, int month) {

		ReservationListByDateInternalRequestDto requestDto = ReservationListByDateInternalRequestDto.builder()
			.restaurantId(restaurantId)
			.year(year)
			.month(month)
			.containCancelled(false)
			.build();
		List<ReservationDetailAllInternalResponseDto> reservations = getReservationDto(
			reservationServiceClient.getListReservationsByDate(requestDto));

		Map<LocalDate, RevenuePerDayResponseDto> dailySalesMap = new HashMap<>();
		long totalRevenue = 0;

		List<MenuDetailAllInternalResponseDto> menus = restaurantServiceClient.getMenuDetailByRestaurantId(restaurantId)
			.getBody()
			.getData();
		Map<Long, MenuDetailAllInternalResponseDto> menuMap = new HashMap<>();
		for (MenuDetailAllInternalResponseDto menu : menus) {
			menuMap.put(menu.getMenuId(), menu);
		}

		List<Long> reservationIds = new ArrayList<>();
		for (ReservationDetailAllInternalResponseDto reservation : reservations) {
			reservationIds.add(reservation.getReservationId());
		}

		Map<Long, List<OrderDetailMenuInternalResponseDto>> orders = orderServiceClient.getListOrderDetailByReservationIds(
			OrderListByReservationIdInternalRequestDto.builder()
				.reservationIds(reservationIds)
				.build()
		).getBody().getData();

		// 각 예약별로 일자별 매출과 예약 건수를 계산
		for (ReservationDetailAllInternalResponseDto reservation : reservations) {
			LocalDate reservationDate = reservation.getReservationDate();
			RevenuePerDayResponseDto dailyData = dailySalesMap.getOrDefault(reservationDate,
				new RevenuePerDayResponseDto(0L, 0));

			// 예약에 연결된 Orders의 매출 계산
			long dailyRevenue = 0;
			List<OrderDetailMenuInternalResponseDto> reservationOrders = orders.get(reservation.getReservationId());
			if (reservationOrders != null) {
				dailyRevenue = reservationOrders.stream()
					.mapToLong(order -> {
						return (long)menuMap.get(order.getMenuId()).getPrice() * order.getTotalCnt();
					})
					.sum();
			}

			// 매출과 예약 건수를 누적
			dailyData = RevenuePerDayResponseDto.builder()
				.revenue(dailyData.getRevenue() + dailyRevenue)
				.reservationCnt(dailyData.getReservationCnt() + 1)
				.build();

			dailySalesMap.put(reservationDate, dailyData);
			totalRevenue += dailyRevenue; // 전체 매출 합산
		}

		// LocalDate 순으로 정렬
		Map<LocalDate, RevenuePerDayResponseDto> sortedDailySalesMap = dailySalesMap.entrySet().stream()
			.sorted(Map.Entry.comparingByKey()) // LocalDate로 정렬
			.collect(Collectors.toMap(
				Map.Entry::getKey,
				Map.Entry::getValue,
				(oldValue, newValue) -> oldValue,
				LinkedHashMap::new // 순서를 유지하는 LinkedHashMap으로 변환
			));

		return RevenueStatisticResponseDto.builder()
			.totalRevenue(totalRevenue)
			.revenues(sortedDailySalesMap)
			.build();
	}

	/**
	 * 해당 연월의 날짜별 예약, 취소 카운트를 리턴하는 메소드
	 *
	 * @param restaurantId 식당 id
	 * @param year 검색 연도
	 * @param month 검색 월
	 * @return 날짜별 예약, 취소 카운트 목록
	 */
	@Override
	public ReservationCountStatisticResponseDto getReservationCountStatistics(Long restaurantId, int year,
		int month) {
		ReservationListByDateInternalRequestDto requestDto = ReservationListByDateInternalRequestDto.builder()
			.restaurantId(restaurantId)
			.year(year)
			.month(month)
			.containCancelled(true)
			.build();

		List<ReservationDetailAllInternalResponseDto> reservations = getReservationDto(
			reservationServiceClient.getListReservationsByDate(requestDto));

		Map<LocalDate, ReservationCountPerDayResponseDto> dailyReservationCountMap = new HashMap<>();

		// 각 예약별로 일자별 예약 수와 취소된 예약 수 계산
		for (ReservationDetailAllInternalResponseDto reservation : reservations) {
			LocalDate reservationDate = reservation.getReservationDate();
			ReservationCountPerDayResponseDto dailyData = dailyReservationCountMap.getOrDefault(reservationDate,
				new ReservationCountPerDayResponseDto(0L, 0));

			// 예약 상태에 따라 reserved 또는 cancelled 값 증가
			if (reservation.isCancelled()) {
				dailyData = ReservationCountPerDayResponseDto.builder()
					.reserved(dailyData.getReserved()) // 취소된 예약은 예약된 수에 영향을 주지 않음
					.cancelled(dailyData.getCancelled() + 1) // 취소된 예약 수 증가
					.build();
			} else {
				dailyData = ReservationCountPerDayResponseDto.builder()
					.reserved(dailyData.getReserved() + 1) // 예약된 수 증가
					.cancelled(dailyData.getCancelled()) // 취소된 예약 수는 유지
					.build();
			}

			dailyReservationCountMap.put(reservationDate, dailyData);
		}

		// LocalDate 순으로 정렬
		Map<LocalDate, ReservationCountPerDayResponseDto> sortedReservationCountMap = dailyReservationCountMap.entrySet()
			.stream()
			.sorted(Map.Entry.comparingByKey()) // LocalDate로 정렬
			.collect(Collectors.toMap(
				Map.Entry::getKey,
				Map.Entry::getValue,
				(oldValue, newValue) -> oldValue,
				LinkedHashMap::new // 순서를 유지하는 LinkedHashMap으로 변환
			));

		return ReservationCountStatisticResponseDto.builder()
			.reservationCounts(sortedReservationCountMap)
			.build();
	}

	/**
	 * 사용자가 가장 많이 방문한 식당 5개를 리턴하는 메소드
	 *
	 * @param userId 사용자 정보
	 * @return 가장 많이 방문한 식당 목록
	 */
	@Override
	public List<UserRestaurantVisitStatisticResponseDto> getRestaurantVisitStatisticsByUserId(Long userId) {
		LocalDate today = LocalDate.now();
		LocalDate startDate = today.minusMonths(12).withDayOfMonth(1);     // 12개월 전 1일

		ReservationListByUserIdAndDateInternalRequestDto requestDto = ReservationListByUserIdAndDateInternalRequestDto.builder()
			.userId(userId)
			.startDate(startDate)
			.build();

		List<ReservationDetailAllInternalResponseDto> reservations = getReservationDto(
			reservationServiceClient.getListReservationsByUserIdAndDate(requestDto));

		Map<Long, Long> statistics = reservations.stream()
			.collect(
				Collectors.groupingBy(ReservationDetailAllInternalResponseDto::getRestaurantId, Collectors.counting()));

		// 통계를 DTO로 변환하고, 방문 횟수 기준으로 내림차순 정렬, 상위 5개만 리턴
		return statistics.entrySet().stream()
			.map(entry -> {
				Long restaurantId = entry.getKey();
				Long visitCount = entry.getValue();
				RestaurantDetailIdNameImageInternalResponseDto restaurant = restaurantServiceClient.getRestaurantNameAndImageByRestaurantId(
						restaurantId).getBody()
					.getData();

				return UserRestaurantVisitStatisticResponseDto.builder()
					.restaurantId(restaurant.getRestaurantId()) // 레스토랑 ID
					.restaurantName(restaurant.getRestaurantName()) // 레스토랑 이름
					.restaurantImage(restaurant.getImage()) // 이미지 리스트가 비어있으면 null
					.restaurantVisitCount(visitCount.intValue()) // 방문 횟수
					.restaurantCategory(restaurant.getCategoryName()) // 레스토랑 카테고리
					.build();
			})
			.sorted(Comparator.comparing(UserRestaurantVisitStatisticResponseDto::getRestaurantVisitCount)
				.reversed()) // 방문 횟수 기준으로 정렬 (내림차순)
			.limit(5) // 상위 5개만 선택
			.collect(Collectors.toList()); // List<UserRestaurantVisitStatisticResponseDto>로 변환
	}

	/**
	 * n개월치 예약 데이터를 받아 피크 월을 리턴하는 메소드
	 *
	 * @param reservations 예약 목록
	 * @return 피크타임 순으로 정렬된 요일 목록
	 */
	public Map<Integer, Long> getMonthlyStatsByMonths(List<ReservationDetailAllInternalResponseDto> reservations) {
		return reservations.stream()
			.collect(Collectors.groupingBy(
				reservation -> reservation.getReservationDate().getMonthValue(), // 월을 숫자(1~12)로 그룹화
				Collectors.counting() // 각 월별 예약 수 카운트
			))
			.entrySet().stream()
			.sorted(Map.Entry.<Integer, Long>comparingByValue().reversed()) // 예약 수에 따라 정렬
			.collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1,
				LinkedHashMap::new)); // 결과를 LinkedHashMap에 담아서 순서를 유지
	}

	/**
	 * n개월치 예약 데이터를 받아 피크 요일을 리턴하는 메소드
	 *
	 * @param reservations 예약 목록
	 * @return 피크타임 순으로 정렬된 요일 목록
	 */
	public Map<String, Long> getDayOfWeekStatsByMonths(List<ReservationDetailAllInternalResponseDto> reservations) {
		// 요일을 한글로 변환한 기본 맵 (월~일)
		Map<String, Long> dayOfWeekMap = new LinkedHashMap<>();
		dayOfWeekMap.put("월", 0L);
		dayOfWeekMap.put("화", 0L);
		dayOfWeekMap.put("수", 0L);
		dayOfWeekMap.put("목", 0L);
		dayOfWeekMap.put("금", 0L);
		dayOfWeekMap.put("토", 0L);
		dayOfWeekMap.put("일", 0L);

		// 예약 데이터를 요일별로 카운트하여 맵을 업데이트
		reservations.stream()
			.collect(Collectors.groupingBy(
				reservation -> convertDayOfWeekToKorean(reservation.getReservationDate().getDayOfWeek()), // 요일을 한글로 변환
				Collectors.counting() // 각 요일별 예약 수 카운트
			))
			.forEach((day, count) -> dayOfWeekMap.merge(day, count, Long::sum)); // 값이 있으면 더하고, 없으면 추가

		return dayOfWeekMap;
	}

	/**
	 * n개월치 예약 데이터를 받아 30분 단위의 시간대별 피크타임을 리턴하는 메소드
	 *
	 * @param reservations 예약 목록
	 * @return 피크타임 순으로 정렬된 시간 목록
	 */
	public Map<String, Long> getHourlyStatsByMonths(Long restaurantId,
		List<ReservationDetailAllInternalResponseDto> reservations) {
		RestaurantDetailTimeInternalResponseDto restaurant = restaurantServiceClient.getRestaurantDetailTimeByRestaurantId(
				restaurantId).getBody()
			.getData();

		// 기본 값 초기화
		Map<String, Long> hourlyStatsMap = new LinkedHashMap<>();

		// restaurant의 startTime과 endTime을 기본값으로 추가
		hourlyStatsMap.put(getHalfHourSlot(restaurant.getOpenTime()), 0L);
		hourlyStatsMap.put(getHalfHourSlot(restaurant.getCloseTime()), 0L);

		// 예약 데이터를 바탕으로 시간대별로 그룹화하여 카운트
		reservations.stream()
			.collect(Collectors.groupingBy(
				reservation -> getHalfHourSlot(reservation.getStartTime()), // 30분 단위로 그룹화
				Collectors.counting() // 각 시간대별 예약 수 카운트
			))
			.forEach((timeSlot, count) -> hourlyStatsMap.merge(timeSlot, count, Long::sum)); // 기존 값에 추가

		// 시간 순서로 정렬
		return hourlyStatsMap.entrySet().stream()
			.sorted(Comparator.comparing(entry -> LocalTime.parse(entry.getKey()))) // 시간을 기준으로 정렬
			.collect(Collectors.toMap(
				Map.Entry::getKey,
				Map.Entry::getValue,
				(e1, e2) -> e1,
				LinkedHashMap::new)); // 순서 유지
	}


	public Map<String, Long> getFullHourlyStatsByMonths(Long restaurantId,
		List<ReservationDetailAllInternalResponseDto> reservations) {
		RestaurantDetailTimeInternalResponseDto restaurant = restaurantServiceClient.getRestaurantDetailTimeByRestaurantId(
				restaurantId).getBody()
			.getData();

		// startTime과 endTime을 정각으로 보정
		LocalTime startTime = restaurant.getOpenTime().truncatedTo(ChronoUnit.HOURS);
		LocalTime endTime = restaurant.getCloseTime().truncatedTo(ChronoUnit.HOURS);
		if (restaurant.getOpenTime().getMinute() > 0) {
			startTime = startTime.plusHours(1); // 시작 시간이 정각이 아니면 다음 정각으로 이동
		}

		// 기본 값 초기화
		Map<String, Long> hourlyStatsMap = new LinkedHashMap<>();

		// 보정된 startTime과 endTime 사이의 모든 정각 시간을 채움
		LocalTime currentTime = startTime;
		while (!currentTime.isAfter(endTime)) {
			hourlyStatsMap.put(currentTime.toString(), 0L);
			currentTime = currentTime.plusHours(1); // 1시간 단위로 증가
		}

		// 예약 데이터를 바탕으로 시간대별로 그룹화하여 카운트
		reservations.stream()
			.collect(Collectors.groupingBy(
				reservation -> reservation.getStartTime().truncatedTo(ChronoUnit.HOURS).toString(), // 정각 시간대별 그룹화
				Collectors.counting() // 각 시간대별 예약 수 카운트
			))
			.forEach((timeSlot, count) -> hourlyStatsMap.merge(timeSlot, count, Long::sum)); // 기존 값에 추가

		// 이미 시간 순서대로 채웠기 때문에 추가 정렬은 필요 없음
		return hourlyStatsMap;
	}


	/**
	 * 최근 5일간의 매출 내역을 리턴하는 메소드
	 *
	 * @param restaurantId 식당 정보
	 * @return 5일간의 매출 내역 목록
	 */
	public Map<String, Long> getRevenueByLastFiveDays(Long restaurantId) {
		LocalDate today = LocalDate.now();
		LocalDate endDate = today.minusDays(1); // 어제
		LocalDate startDate = today.minusDays(5); // 5일 전

		// 날짜 포맷 설정 (MM-dd)
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("MM-dd");

		// 최근 5일간의 Reservation을 가져옴
		ReservationListByRangeInternalRequestDto requestDto = ReservationListByRangeInternalRequestDto.builder()
			.restaurantId(restaurantId)
			.startDate(startDate)
			.endDate(endDate)
			.build();

		List<ReservationDetailAllInternalResponseDto> reservations = getReservationDto(
			reservationServiceClient.getListReservationsByRange(requestDto));

		List<MenuDetailAllInternalResponseDto> menus = restaurantServiceClient.getMenuDetailByRestaurantId(restaurantId)
			.getBody()
			.getData();
		Map<Long, MenuDetailAllInternalResponseDto> menuMap = new HashMap<>();
		for (MenuDetailAllInternalResponseDto menu : menus) {
			menuMap.put(menu.getMenuId(), menu);
		}

		// 날짜별로 매출을 0으로 초기화
		Map<String, Long> salesMap = new HashMap<>();
		for (LocalDate date = startDate; !date.isAfter(endDate); date = date.plusDays(1)) {
			salesMap.put(date.format(formatter), 0L); // MM-dd 형식으로 변환하여 저장
		}

		List<Long> reservationIds = reservations.stream()
			.map(ReservationDetailAllInternalResponseDto::getReservationId)
			.collect(Collectors.toList());

		Map<Long, List<OrderDetailMenuInternalResponseDto>> orders = orderServiceClient.getListOrderDetailByReservationIds(
			OrderListByReservationIdInternalRequestDto.builder()
				.reservationIds(reservationIds)
				.build()
		).getBody().getData();

		// 예약 정보를 바탕으로 매출 계산
		for (ReservationDetailAllInternalResponseDto reservation : reservations) {
			String reservationDate = reservation.getReservationDate().format(formatter);

			// 예약에 연결된 Orders 처리
			List<OrderDetailMenuInternalResponseDto> reservationOrders = orders.get(reservation.getReservationId());
			if (reservationOrders != null) { // Null 체크
				long totalSalesForDay = reservationOrders.stream()
					.mapToLong(order -> {
						// 메뉴 정보 가져오기
						MenuDetailAllInternalResponseDto menu = menuMap.get(order.getMenuId());
						return (menu != null ? (long) menu.getPrice() : 0) * order.getTotalCnt(); // 메뉴가 없으면 0 처리
					})
					.sum();

				// 날짜별 매출을 Map에 추가
				salesMap.merge(reservationDate, totalSalesForDay, Long::sum);
			}
		}

		// 날짜 순으로 정렬하여 반환
		return salesMap.entrySet().stream()
			.sorted(Map.Entry.comparingByKey()) // 날짜 순으로 정렬
			.collect(
				Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue, (e1, e2) -> e1, LinkedHashMap::new)); // 순서 유지
	}

	/**
	 * 최근 3개월치의 인기 메뉴 통계를 리턴하는 메소드
	 *
	 * @param restaurantId 식당 정보
	 * @return 인기 메뉴 통계 목록
	 */
	public List<MenuStatisticResponseDto> getPopularMenusByLastThreeMonths(Long restaurantId) {
		LocalDate today = LocalDate.now();
		LocalDate endDate = today.minusDays(today.getDayOfMonth()); // 이번 달의 첫 날 이전
		LocalDate startDate = endDate.minusMonths(3).withDayOfMonth(1); // 3개월 전 1일

		ReservationListByRangeInternalRequestDto requestDto = ReservationListByRangeInternalRequestDto.builder()
			.restaurantId(restaurantId)
			.startDate(startDate)
			.endDate(endDate)
			.build();

		// 최근 3개월간의 Reservation 가져오기
		List<ReservationDetailAllInternalResponseDto> reservations = getReservationDto(
			reservationServiceClient.getListReservationsByRange(requestDto));

		// 메뉴별 주문 수량 합산을 위한 Map
		Map<Long, Long> menuOrderCountMap = new HashMap<>();

		List<Long> reservationIds = new ArrayList<>();
		for (ReservationDetailAllInternalResponseDto reservation : reservations) {
			reservationIds.add(reservation.getReservationId());
		}

		Map<Long, List<OrderDetailMenuInternalResponseDto>> orders = orderServiceClient.getListOrderDetailByReservationIds(
			OrderListByReservationIdInternalRequestDto.builder()
				.reservationIds(reservationIds)
				.build()
		).getBody().getData();

		// 각 예약에 연결된 Orders 처리
		for (ReservationDetailAllInternalResponseDto reservation : reservations) {
			List<OrderDetailMenuInternalResponseDto> orderList = orders.get(reservation.getReservationId());
			if (orderList == null)
				continue;
			for (OrderDetailMenuInternalResponseDto order : orderList) {
				Long menuId = order.getMenuId();
				Long orderCnt = (long)order.getTotalCnt();
				menuOrderCountMap.merge(menuId, orderCnt, Long::sum);
			}
		}

		List<MenuDetailAllInternalResponseDto> menus = restaurantServiceClient.getMenuDetailByRestaurantId(restaurantId)
			.getBody()
			.getData();

		Map<Long, MenuDetailAllInternalResponseDto> menuMap = new HashMap<>();
		for (MenuDetailAllInternalResponseDto menu : menus) {
			menuMap.put(menu.getMenuId(), menu);
		}

		// 메뉴별로 주문 수량을 기준으로 정렬 후, DTO로 변환
		return menuOrderCountMap.entrySet().stream()
			.map(entry -> {
				Long menuId = entry.getKey();
				Long orderCnt = entry.getValue();
				MenuDetailAllInternalResponseDto menu = menuMap.get(menuId);
				if (menu == null) {
					throw new IllegalArgumentException("Menu not found");
				}
				return new MenuStatisticResponseDto(menu.getMenuId(), menu.getName(), menu.getImage(), orderCnt);
			})
			.sorted(Comparator.comparingLong(MenuStatisticResponseDto::getOrderCnt).reversed()) // 주문 수량 기준으로 내림차순 정렬
			.collect(Collectors.toList());
	}

	/**
	 * 정렬된 인기메뉴 리스트에서 상위 3개를 리턴하는 메소드
	 *
	 * @param menuStatistics 정렬된 인기 메뉴 리스트
	 * @return 상위 3개의 메뉴
	 */
	public List<MenuStatisticResponseDto> getTop3PopularMenus(List<MenuStatisticResponseDto> menuStatistics) {
		// 상위 3개의 인기 메뉴 반환
		return menuStatistics.stream()
			.limit(3) // 상위 3개를 가져옴
			.collect(Collectors.toList());
	}

	/**
	 * 정렬된 인기메뉴 리스트에서 하위 3개를 리턴하는 메소드
	 *
	 * @param menuStatistics 정렬된 인기 메뉴 리스트
	 * @return 하위 3개의 메뉴
	 */
	public List<MenuStatisticResponseDto> getBottom3PopularMenus(List<MenuStatisticResponseDto> menuStatistics) {
		int menuSize = menuStatistics.size();

		if (menuSize <= 3) {
			// 메뉴가 3개 이하일 경우, 그대로 역순으로 반환
			List<MenuStatisticResponseDto> bottomMenus = new ArrayList<>(menuStatistics);
			Collections.reverse(bottomMenus); // 역순으로 뒤집음
			return bottomMenus;
		}

		// 하위 3개를 추출하고 역순으로 정렬
		List<MenuStatisticResponseDto> bottomMenus = menuStatistics.stream()
			.skip(menuSize - 3) // 하위 3개를 가져옴
			.collect(Collectors.toList());

		// 리스트를 역순으로 뒤집음
		Collections.reverse(bottomMenus);

		return bottomMenus;
	}

	/**
	 * 테이블의 회전율을 계산하여 리턴하는 메소드
	 *
	 * @param restaurantId 식당 정보
	 * @param reservations 예약 목록
	 * @return 회전율
	 */
	public double getTurnoverRate(Long restaurantId, List<ReservationDetailAllInternalResponseDto> reservations) {
		if (!restaurantServiceClient.validateRestaurantStructureByRestaurantId(restaurantId)) {
			throw new RestaurantStructureNotFoundException("매장 구조 정보가 존재하지 않습니다.");
		}

		List<Integer> restaurantTables = restaurantServiceClient.getListRestaurantTableNumberByRestaurantId(
				restaurantId).getBody().getData()
			.getTableNumbers();
		if (restaurantTables.isEmpty()) {
			throw new RestaurantStructureNotFoundException("매장 테이블 정보가 존재하지 않습니다.");
		}

		// 해당 매장의 테이블 수
		int totalTableCount = restaurantTables.size();

		// 해당 월의 예약된 테이블 수
		int reservedTableCount = getTotalReservationTableCount(reservations);

		// 해당 월의 예약을 받은 날 수
		int reservedDate = getUniqueReservationDatesCount(reservations);

		double turnoverRate = (double)reservedTableCount / totalTableCount / reservedDate;

		// 소수점 첫째 자리까지 반올림 (ex: 0.12345 -> 0.1)
		return Math.round(turnoverRate * 10) / 10.0;

	}

	/**
	 * 평균 테이블 이용 시간
	 *
	 * @param reservations 예약 목록
	 * @return 평균 테이블 이용 시간
	 */
	public int getAverageUsageTime(List<ReservationDetailAllInternalResponseDto> reservations) {
		long totalMinutes = 0;

		// 각 예약의 이용 시간 계산 (분 단위)
		for (ReservationDetailAllInternalResponseDto reservation : reservations) {
			LocalTime startTime = reservation.getStartTime();
			LocalTime endTime = reservation.getEndTime();

			// startTime과 endTime의 차이(분)를 계산
			long minutes = Duration.between(startTime, endTime).toMinutes();
			totalMinutes += minutes;
		}

		// 예약의 총 개수로 나누어 평균 이용 시간 계산
		return reservations.isEmpty() ? 0 : (int)(totalMinutes / reservations.size());
	}

	/**
	 * 예약 목록 중 고유 예약 일자 수를 리턴하는 메소드
	 * @param reservations 예약 목록
	 * @return 고유 예약 일자 수
	 */
	public int getUniqueReservationDatesCount(List<ReservationDetailAllInternalResponseDto> reservations) {
		return reservations.stream()
			.map(ReservationDetailAllInternalResponseDto::getReservationDate)
			.collect(Collectors.toSet())
			.size();
	}

	/**
	 * 예약 목록의 예약 테이블 수의 합을 리턴하는 메소드
	 *
	 * @param reservations 예약 목록
	 * @return 예약 테이블 수 합
	 */
	public int getTotalReservationTableCount(List<ReservationDetailAllInternalResponseDto> reservations) {
		int totalTableCount = 0;

		// 각 예약별로 연결된 ReservationTable 수를 합산
		for (ReservationDetailAllInternalResponseDto reservation : reservations) {
			List<Integer> reservationTables = reservationServiceClient.getReservationTableNumberByReservationId(
					reservation.getReservationId()).getBody().getData()
				.getTableNumbers();
			totalTableCount += reservationTables.size(); // 각 예약에 연결된 테이블 수를 더함
		}

		return totalTableCount;
	}

	/**
	 * 상위 n개의 Map 데이터만 가져오는 메소드
	 *
	 * @param originalMap Integer, Long 형태의 Map
	 * @param limit 필터링 개수
	 * @return 상위 n개의 key-value
	 */
	public static Map<Integer, Long> filterTopByValueByIntegerMap(Map<Integer, Long> originalMap, int limit) {
		return originalMap.entrySet()
			.stream()
			.sorted(Map.Entry.<Integer, Long>comparingByValue().reversed())
			.limit(limit)
			.collect(Collectors.toMap(
				Map.Entry::getKey,
				Map.Entry::getValue,
				(e1, e2) -> e1,
				LinkedHashMap::new
			));
	}

	/**
	 * 상위 n개의 Map 데이터만 가져오는 메소드
	 *
	 * @param originalMap String, Long 형태의 Map
	 * @param limit 필터링 개수
	 * @return 상위 n개의 key-value
	 */
	public static Map<String, Long> filterTopByValueByStringMap(Map<String, Long> originalMap, int limit) {
		return originalMap.entrySet()
			.stream()
			.sorted(Map.Entry.<String, Long>comparingByValue().reversed())
			.limit(limit)
			.collect(Collectors.toMap(
				Map.Entry::getKey,
				Map.Entry::getValue,
				(e1, e2) -> e1,
				LinkedHashMap::new
			));
	}

	/**
	 * 시간을 30분 단위의 문자열로 변환하는 메소드
	 *
	 * @param time 변환할 시간
	 * @return 변환된 시간 정보
	 */
	public String getHalfHourSlot(LocalTime time) {
		LocalTime halfHourSlot = time.truncatedTo(ChronoUnit.HOURS) // 시간을 먼저 00분으로 맞춘 후
			.plusMinutes(time.getMinute() >= 30 ? 30 : 0); // 30분 기준으로 그룹화
		return halfHourSlot.toString(); // 결과를 "HH:mm" 형식으로 반환
	}

	/**
	 * 요일을 한국어 약어로 변환하는 메소드
	 *
	 * @param dayOfWeek 요일 정보 (DayOfWeek)
	 * @return 한국어 약어 형식의 요일
	 */
	public String convertDayOfWeekToKorean(DayOfWeek dayOfWeek) {
		return switch (dayOfWeek) {
			case MONDAY -> "월";
			case TUESDAY -> "화";
			case WEDNESDAY -> "수";
			case THURSDAY -> "목";
			case FRIDAY -> "금";
			case SATURDAY -> "토";
			case SUNDAY -> "일";
		};
	}

	@Override
	public void validateUserRoleByUserId(Long userId) {

		if (!userServiceClient.validateUser(userId)) {
			throw new UserNotFoundException("존재하지 않는 사용자");
		}

		Role role = null;

		ResponseEntity<ResponseDto<UserDetailRoleInternalResponseDto>> userEntity =
			userServiceClient.getUserRoleByUserId(userId);

		if (userEntity.getStatusCode().value() == 200 && userEntity.getBody() != null) {
			ResponseDto<UserDetailRoleInternalResponseDto> responseDto = userEntity.getBody();
			if (responseDto.getData() != null) {
				role = responseDto.getData().getRole();
			}
		}

		if (role == null) {
			throw new NotAuthorizedException("접근 권한이 없습니다.");
		}

		if (role != Role.MANAGER) {
			throw new NotAuthorizedException("접근 권한이 없습니다.");
		}

	}

	@Override
	public Long getRestaurantIdByUserId(Long userId) {

		Long restaurantId = null;
		ResponseEntity<ResponseDto<RestaurantDetailIdNameInternalResponseDto>> restaurantEntity =
			restaurantServiceClient.getRestaurantIdNameByUserId(userId);

		if (restaurantEntity.getStatusCode().value() == 200 && restaurantEntity.getBody() != null) {
			ResponseDto<RestaurantDetailIdNameInternalResponseDto> responseDto = restaurantEntity.getBody();
			if (responseDto.getData() != null) {
				restaurantId = responseDto.getData().getRestaurantId();
			}
		}

		if (restaurantId == null) {
			throw new RestaurantNotFoundException("등록된 식당이 없습니다.");
		}

		return restaurantId;
	}

	/**
	 * 금일 통계 정보를 리턴하는 메서드
	 * @param restaurantId 식당 id
	 * @return 금일 통계 정보
	 */
	@Override
	public DailyStatisticResponseDto getDailyStatistics(Long restaurantId) {
		DailyReservationStatisticInternalResponseDto dailyReservations = reservationServiceClient.getDailyReservation(
			restaurantId).getBody().getData();

		Map<String, Long> hourStatistics = getFullHourlyStatsByMonths(restaurantId, dailyReservations.getReservations());

		Map<Long, List<OrderDetailMenuInternalResponseDto>> orders = orderServiceClient.getListOrderDetailByReservationIds(
				new OrderListByReservationIdInternalRequestDto(dailyReservations.getPastReservationIds()))
			.getBody()
			.getData();

		List<MenuDetailAllInternalResponseDto> menus = restaurantServiceClient.getMenuDetailByRestaurantId(restaurantId)
			.getBody()
			.getData();
		Map<Long, MenuDetailAllInternalResponseDto> menuMap = new HashMap<>();
		for (MenuDetailAllInternalResponseDto menu : menus) {
			menuMap.put(menu.getMenuId(), menu);
		}

		int revenue = 0;
		// 예약에 연결된 Orders의 매출 계산
		long dailyRevenue = 0;

		for(Map.Entry<Long, List<OrderDetailMenuInternalResponseDto>> reservations : orders.entrySet()) {
			List<OrderDetailMenuInternalResponseDto> reservationOrders = orders.get(reservations.getKey());
			if (reservationOrders != null) {
				revenue += (int)reservationOrders.stream()
					.mapToLong(order -> (long)menuMap.get(order.getMenuId()).getPrice() * order.getPaidCnt())
					.sum();
			}
		}
		return DailyStatisticResponseDto.builder()
			.hourStatistics(hourStatistics)
			.totalReservationCount(dailyReservations.getTotalReservationCount())
			.pastReservationCount(dailyReservations.getPastReservationCount())
			.visitCount(dailyReservations.getVisitCount())
			.revenue(revenue)
			.build();

	}

	public List<ReservationDetailAllInternalResponseDto> getReservationDto(
		ResponseEntity<ResponseDto<List<ReservationDetailAllInternalResponseDto>>> reservationEntity) {

		if (reservationEntity.getStatusCode().value() == 200 && reservationEntity.getBody() != null) {

			ResponseDto<List<ReservationDetailAllInternalResponseDto>> responseDto = reservationEntity.getBody();
			if (responseDto.getData() != null) {
				return new ArrayList<>(responseDto.getData());
			}
		}
		return null;
	}

	public Map<Long, List<OrderDetailMenuInternalResponseDto>> getOrdersByReservations(
		List<ReservationDetailAllInternalResponseDto> reservations) {
		List<Long> reservationIds = new ArrayList<>();
		for (ReservationDetailAllInternalResponseDto reservation : reservations) {
			reservationIds.add(reservation.getReservationId());
		}

		Map<Long, List<OrderDetailMenuInternalResponseDto>> orders = new HashMap<>();

		orders = orderServiceClient.getListOrderDetailByReservationIds(
			OrderListByReservationIdInternalRequestDto.builder()
				.reservationIds(reservationIds)
				.build()
		).getBody().getData();

		return orders;
	}

	private UserListGenderAndAgeStatisticInternalResponseDto getUserInfosByReservations(
		List<ReservationDetailAllInternalResponseDto> reservations) {
		Map<Long, Integer> userIdCountMap = reservations.stream()
			.filter(r -> r.getUserId() != null) // null인 userId를 제외
			.collect(Collectors.groupingBy(
				ReservationDetailAllInternalResponseDto::getUserId,
				Collectors.summingInt(r -> 1)
			));

		UserListGenderAndAgeStatisticInternalRequestDto requestDto = UserListGenderAndAgeStatisticInternalRequestDto.builder()
			.userIds(userIdCountMap)
			.build();

		return userServiceClient.getUserGenderAndAgesByUserIds(requestDto).getBody().getData();
	}

	public Map<Integer, Integer> filterTop5MemberGroupByReservations(
		List<ReservationDetailAllInternalResponseDto> reservations) {
		// 예약 인원수 별 카운팅
		Map<Integer, Integer> groupedReservations = reservations.stream()
			.collect(Collectors.groupingBy(
				ReservationDetailAllInternalResponseDto::getMemberCnt,
				Collectors.summingInt(r -> 1)
			));

		// 각 인원수 별 예약 수에 따라 정렬
		List<Map.Entry<Integer, Integer>> sortedEntries = groupedReservations.entrySet().stream()
			.sorted(Map.Entry.<Integer, Integer>comparingByValue().reversed())
			.toList();

		// 상위 5개 예약 필터링
		Map<Integer, Integer> result = sortedEntries.stream()
			.limit(5) // Take the top 5 entries
			.collect(Collectors.toMap(
				Map.Entry::getKey, // Keep the key (memberCnt)
				Map.Entry::getValue, // Keep the value (reservation count)
				(oldValue, newValue) -> oldValue, // Merge function (not needed here)
				LinkedHashMap::new // Maintain order in the result
			));

		// 상위 5개를 제외한 나머지 예약 수 합 계산
		int othersSum = sortedEntries.stream()
			.skip(5) // Skip the top 5 entries
			.mapToInt(Map.Entry::getValue) // Extract the reservation counts
			.sum();

		// 해당 예약을 0 이라는 키값으로 map에 추가
		if (othersSum > 0) {
			result.put(0, othersSum);
		}

		return result;
	}

	private Map<String, Integer> convertAgesByUserAgeInfos(Map<Integer, Integer> ageStatistics) {
		int currentYear = Year.now().getValue(); // 현재 연도
		Map<String, Integer> ageGroupMap = new LinkedHashMap<>();

		// 초기화: 연령대 그룹을 0으로 초기화
		ageGroupMap.put("10대", 0);
		ageGroupMap.put("20대", 0);
		ageGroupMap.put("30대", 0);
		ageGroupMap.put("40대", 0);
		ageGroupMap.put("50대 이상", 0);

		for (Map.Entry<Integer, Integer> entry : ageStatistics.entrySet()) {
			int birthYear = entry.getKey(); // 출생 연도
			int count = entry.getValue();  // 인원수
			int age = currentYear - birthYear; // 나이 계산

			// 연령대에 따라 분류
			if (age >= 10 && age < 20) {
				ageGroupMap.put("10대", ageGroupMap.get("10대") + count);
			} else if (age >= 20 && age < 30) {
				ageGroupMap.put("20대", ageGroupMap.get("20대") + count);
			} else if (age >= 30 && age < 40) {
				ageGroupMap.put("30대", ageGroupMap.get("30대") + count);
			} else if (age >= 40 && age < 50) {
				ageGroupMap.put("40대", ageGroupMap.get("40대") + count);
			} else if (age >= 50) {
				ageGroupMap.put("50대 이상", ageGroupMap.get("50대 이상") + count);
			}
		}

		return ageGroupMap;
	}
}

