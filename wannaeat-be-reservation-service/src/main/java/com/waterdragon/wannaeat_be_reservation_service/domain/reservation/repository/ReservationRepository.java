package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.repository;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Optional;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.domain.Reservation;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.detail.ReservationCountResponseDto;

import jakarta.persistence.LockModeType;

public interface ReservationRepository extends JpaRepository<Reservation, Long> {

	Page<Reservation> findByUserId(Long userId, Pageable pageable);

	Page<Reservation> findByUserIdOrderByReservationDateDesc(Long userId, Pageable pageable);

	int countByUserIdAndRestaurantId(Long userId, Long restaurantId);

	Page<Reservation> findByRestaurantIdAndReservationDateAndCancelledIsFalse(Long restaurantId,
		LocalDate reservationDate, Pageable pageable);

	Optional<Reservation> findByReservationId(Long reservationId);

	@Lock(LockModeType.PESSIMISTIC_WRITE)
	@Query("SELECT r FROM Reservation r WHERE r.reservationId = :reservationId")
	Optional<Reservation> findByReservationIdWithLock(@Param("reservationId") Long reservationId);

	Optional<Reservation> findByReservationUrl(String url);

	@Lock(LockModeType.PESSIMISTIC_WRITE)
	@Query("SELECT r FROM Reservation r WHERE r.reservationUrl = :reservationUrl")
	Optional<Reservation> findByReservationUrlWithLock(@Param("reservationUrl") String reservationUrl);

	@Query("SELECT r FROM Reservation r JOIN FETCH r.restaurantId WHERE r.reservationUrl = :reservationUrl")
	Optional<Reservation> findByReservationUrlWithRestaurant(@Param("reservationUrl") String reservationUrl);

	@Query(
		"SELECT NEW com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.detail.ReservationCountResponseDto(DAY(r.reservationDate), COUNT(r)) "
			+
			"FROM Reservation r " +
			"WHERE r.restaurantId = :restaurantId " +
			"AND FUNCTION('YEAR', r.reservationDate) = :year " +
			"AND FUNCTION('MONTH', r.reservationDate) = :month " +
			"GROUP BY DAY(r.reservationDate)")
	List<ReservationCountResponseDto> countReservationsByDay(@Param("restaurantId") Long restaurantId,
		@Param("year") int year,
		@Param("month") int month);

	List<Reservation> findByRestaurantIdAndReservationDateAndCancelledFalse(Long restaurantId,
		LocalDate reservationDate);

	List<Reservation> findByRestaurantIdAndReservationDateAndCancelledFalseAndStartTimeLessThanEqualAndEndTimeGreaterThanEqual(
		Long restaurantId, LocalDate reservationDate, LocalTime now, LocalTime now2);

	@Query("SELECT r FROM Reservation r WHERE r.restaurantId = :restaurantId " +
		"AND r.cancelled = false " +
		"AND r.reservationDate BETWEEN :startDate AND :endDate")
	List<Reservation> findReservationsForRestaurantWithinDateRange(@Param("restaurantId") Long restaurant,
		@Param("startDate") LocalDate startDate,
		@Param("endDate") LocalDate endDate);

	@Query("SELECT r FROM Reservation r WHERE r.restaurantId = :restaurantId " +
		"AND r.cancelled = false " +
		"AND FUNCTION('YEAR', r.reservationDate) = :year " +
		"AND FUNCTION('MONTH', r.reservationDate) = :month")
	List<Reservation> findNotCancelledReservationsByRestaurantAndYearAndMonth(
		@Param("restaurantId") Long restaurantId,
		@Param("year") int year,
		@Param("month") int month);

	@Query("SELECT r FROM Reservation r WHERE r.restaurantId = :restaurantId " +
		"AND FUNCTION('YEAR', r.reservationDate) = :year " +
		"AND FUNCTION('MONTH', r.reservationDate) = :month")
	List<Reservation> findReservationsByRestaurantAndYearAndMonth(@Param("restaurantId") Long restaurantId,
		@Param("year") int year,
		@Param("month") int month);

	// 오늘 이후 예약 중 가장 빠른 예약을 찾음 (reservationDate + startTime 기준)
	@Query(
		"SELECT r FROM Reservation r WHERE r.userId = :userId AND r.reservationUrl IS NOT NULL AND r.cancelled = false "
			+ "AND (r.reservationDate > :today OR (r.reservationDate = :today AND r.startTime > :now)) "
			+ "ORDER BY r.reservationDate ASC, r.startTime ASC")
	Page<Reservation> findFirstUpcomingReservation(@Param("userId") Long userId, @Param("today") LocalDate today,
		@Param("now") LocalTime now, Pageable pageable);

	// 오늘 현재 시간 범위 내에 있는 예약 중 가장 빠른 예약을 찾음 (reservationDate + startTime 기준)
	@Query("SELECT r FROM Reservation r WHERE r.userId = :userId AND r.reservationDate = :today "
		+ "AND r.startTime <= :now AND r.endTime >= :now "
		+ "ORDER BY r.reservationDate ASC, r.startTime ASC")
	Page<Reservation> findFirstOngoingReservation(@Param("userId") Long userId, @Param("today") LocalDate today,
		@Param("now") LocalTime now, Pageable pageable);

	@Query("SELECT r FROM Reservation r WHERE r.userId = :userId " +
		"AND r.cancelled = false " +
		"AND r.reservationDate >= :date")
	List<Reservation> findReservationsByUserIdAndDate(@Param("userId") Long userId,
		@Param("date") LocalDate date);
}
