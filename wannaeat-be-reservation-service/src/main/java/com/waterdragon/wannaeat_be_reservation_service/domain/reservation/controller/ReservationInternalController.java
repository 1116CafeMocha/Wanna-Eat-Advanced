package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.domain.Reservation;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.domain.ReservationTable;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.response.detail.ReservationDetailMemberCountInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.response.list.ReservationListTableNumberInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.repository.ReservationRepository;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.service.ReservationService;
import com.waterdragon.wannaeat_be_reservation_service.response.ResponseDto;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/internal")
public class ReservationInternalController {

	private final ReservationRepository reservationRepository;

	/**
	 * 예약 인원수 조회 API
	 *
	 * @param reservationId 예약id
	 * @return 예약 인원수 정보
	 */
	@GetMapping("/reservations/{reservationId}/member-count")
	public ResponseEntity<ResponseDto<ReservationDetailMemberCountInternalResponseDto>> getReservationMemberCountByReservationId(
		@PathVariable Long reservationId) {

		int memberCnt = 0;
		Optional<Reservation> reservation = reservationRepository.findById(reservationId);
		if (reservation.isPresent()) {
			memberCnt = reservation.get().getMemberCnt();
		}

		ResponseDto<ReservationDetailMemberCountInternalResponseDto> responseDto = ResponseDto.<ReservationDetailMemberCountInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("예약 인원수 정보")
			.data(ReservationDetailMemberCountInternalResponseDto.builder()
				.memberCnt(memberCnt)
				.build())
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 예약 테이블 조회 API
	 * @param reservationId 예약 id
	 * @return 예약 테이블 정보
	 */
	@GetMapping("/reservations/{reservationId}/table")
	public ResponseEntity<ResponseDto<ReservationListTableNumberInternalResponseDto>> getReservationTableNumberByReservationId(
		@PathVariable Long reservationId) {

		int memberCnt = 0;
		Optional<Reservation> reservation = reservationRepository.findById(reservationId);
		List<Integer> tableNumbers = null;

		if (reservation.isPresent()) {
			List<ReservationTable> reservationTables = reservation.get().getReservationTables();
			tableNumbers = reservationTables.stream().map(ReservationTable::getTableId).toList();
		}

		ResponseDto<ReservationListTableNumberInternalResponseDto> responseDto = ResponseDto.<ReservationListTableNumberInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("예약 테이블 정보")
			.data(ReservationListTableNumberInternalResponseDto.builder()
				.tableNumbers(tableNumbers)
				.build())
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

}
