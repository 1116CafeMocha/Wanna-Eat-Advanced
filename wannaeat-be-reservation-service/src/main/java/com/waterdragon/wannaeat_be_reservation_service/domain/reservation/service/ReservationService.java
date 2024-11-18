package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail.ReservationDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail.RestaurantDetailQrInfoInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.request.UrlValidationRequestDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.request.register.QrGenerateRequestDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.request.register.ReservationRegisterRequestDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.UrlValidationResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.detail.ManagerMainDataResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.detail.ManagerReservationSummaryResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.detail.RecentReservationResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.detail.ReservationCountResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.detail.ReservationDetailResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.request.list.ReservationListByDateInternalRequestDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.request.list.ReservationListByRangeInternalRequestDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.request.list.ReservationListByUserIdAndDateInternalRequestDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.response.detail.DailyReservationStatisticInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.response.detail.ReservationDetailAllInternalResponseDto;

public interface ReservationService {

	UrlValidationResponseDto validateUrl(UrlValidationRequestDto urlValidationRequestDto,
		String participantIdFromCookie);

	ReservationDetailResponseDto registerReservation(ReservationRegisterRequestDto reservationRegisterRequestDto);

	Page<ReservationDetailResponseDto> getListReservation(Pageable pageable, Long userId);

	ReservationDetailResponseDto getDetailReservationByUser(Long reservationId, Long userId);

	ManagerReservationSummaryResponseDto getListReservationByRestaurantAndDate(LocalDate date, Pageable pageable,
		Long userId);

	List<ReservationCountResponseDto> getListReservationCount(int year, int month, Long userId);

	void removeReservation(Long reservationId, Long userId);

	void editReservation(UrlValidationRequestDto urlValidationRequestDto);

	List<Integer> getListNotReservedTableNumber(Long restaurantId, LocalDate localDate, LocalTime startTime,
		LocalTime endTime);

	String generateEnterQrcode(QrGenerateRequestDto qrGenerateRequestDto);

	Long validateQr(String token);

	// ManagerReservationDetailResponseDto getReservationListByManager(Long reservationId, Long userId);

	RecentReservationResponseDto getRecentReservation(Long userId);

	ManagerMainDataResponseDto getManagerMainData(Long userId);

	ReservationDetailInternalResponseDto getDetailReservationById(Long reservationId);

	List<ReservationDetailAllInternalResponseDto> getListReservationByDate(
		ReservationListByDateInternalRequestDto reservationListByDateInternalRequestDto);

	List<ReservationDetailAllInternalResponseDto> getListReservationByRange(
		ReservationListByRangeInternalRequestDto reservationListByRangeInternalRequestDto);

	List<ReservationDetailAllInternalResponseDto> getListReservationByUserIdAndDate(
		ReservationListByUserIdAndDateInternalRequestDto reservationListByUserIdAndDateInternalRequestDto);

	RestaurantDetailQrInfoInternalResponseDto getDetailQrInfo(String token);

	DailyReservationStatisticInternalResponseDto getDailyReservation(Long restaurantId);
}
