package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.controller;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail.OrderParticipantDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail.ReservationDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail.ReservationIdDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail.ReservationIdDetailLockInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail.ReservationIdRestaurantIdDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail.ReservationReservationParticipantInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail.ReservationShareDataDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.domain.Reservation;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.domain.ReservationParticipant;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.domain.ReservationTable;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.request.register.ReservationRegisterRequestDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.detail.ReservationDetailResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.request.list.ReservationListByDateInternalRequestDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.request.list.ReservationListByRangeInternalRequestDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.request.list.ReservationListByUserIdAndDateInternalRequestDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.request.list.ReservedTableSearchInternalRequestDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.response.detail.DailyReservationStatisticInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.response.detail.ReservationDetailAllInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.response.detail.ReservationDetailMemberCountInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.response.detail.ReservationTableDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.response.list.ReservationListTableNumberInternalResponseDto;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.repository.ReservationParticipantRepository;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.repository.ReservationRepository;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.repository.ReservationTableRepository;
import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.service.ReservationService;
import com.waterdragon.wannaeat_be_reservation_service.response.ResponseDto;

import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/internal")
public class ReservationInternalController {

	private final ReservationService reservationService;
	private final ReservationRepository reservationRepository;
	private final ReservationParticipantRepository reservationParticipantRepository;
	private final ReservationTableRepository reservationTableRepository;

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
		List<Integer> tableNumbers = new ArrayList<>();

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

	/**
	 * 예약 존재여부 검증 API (url로)
	 *
	 * @return boolean 매장 존재 여부
	 */
	@GetMapping("/reservations/{reservationUrl}/url-validate")
	public boolean validateReservationByReservationURL(@PathVariable(name = "reservationUrl") String reservationUrl) {
		return reservationRepository.findByReservationUrl(reservationUrl).isPresent();
	}

	/**
	 * 예약 존재여부 검증 API (id로)
	 *
	 * @param reservationId
	 * @return
	 */
	@GetMapping("/reservations/{reservationId}/validate")
	boolean validateReservationByReservationId(@PathVariable(name = "reservationId") Long reservationId) {
		return reservationRepository.findByReservationId(reservationId).isPresent();
	}

	/**
	 * 사업자 예약 상세 API
	 *
	 * @param reservationId
	 * @return
	 */
	@GetMapping("/reservations/{reservationId}")
	ResponseEntity<ResponseDto<ReservationDetailInternalResponseDto>> getDetailReservationById(
		@PathVariable(name = "reservationId") Long reservationId) {

		ReservationDetailInternalResponseDto reservationDetailInternalResponseDto =
			reservationService.getDetailReservationById(reservationId);

		ResponseDto<ReservationDetailInternalResponseDto> responseDto = ResponseDto.<ReservationDetailInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("사업자 예약 상세 정보")
			.data(reservationDetailInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 결제 요청을 받고, 예약하기 메서드
	 *
	 * @param reservationRegisterRequestDto
	 * @return
	 */
	@PostMapping("/reservations/register")
	ResponseEntity<ResponseDto<ReservationDetailResponseDto>> registerReservation(
		@Valid @RequestBody ReservationRegisterRequestDto reservationRegisterRequestDto) {

		ReservationDetailResponseDto reservationDetailResponseDto = reservationService.registerReservation(
			reservationRegisterRequestDto);
		ResponseDto<ReservationDetailResponseDto> responseDto = ResponseDto.<ReservationDetailResponseDto>builder()
			.status(HttpStatus.CREATED.value())
			.message("예약이 완료되었습니다.")
			.data(reservationDetailResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.CREATED);
	}

	/**
	 * 날짜 범위 예약 목록 조회 API
	 *
	 * @param reservationListByRangeInternalRequestDto 검색 조건
	 * @return List<ReservationDetailAllInternalResponseDto>> 예약 목록 정보
	 */
	@PostMapping("/reservations/statistics/range")
	ResponseEntity<ResponseDto<List<ReservationDetailAllInternalResponseDto>>> getListReservationByRange(
		@RequestBody ReservationListByRangeInternalRequestDto reservationListByRangeInternalRequestDto) {

		List<ReservationDetailAllInternalResponseDto> reservationDetailInternalResponseDtos =
			reservationService.getListReservationByRange(reservationListByRangeInternalRequestDto);

		ResponseDto<List<ReservationDetailAllInternalResponseDto>> responseDto = ResponseDto.<List<ReservationDetailAllInternalResponseDto>>builder()
			.status(HttpStatus.OK.value())
			.message(reservationListByRangeInternalRequestDto.getStartDate() + " ~ "
				+ reservationListByRangeInternalRequestDto.getEndDate() + " 예약 목록 정보")
			.data(reservationDetailInternalResponseDtos)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 특정 연월 예약 목록 조회 API
	 *
	 * @param reservationListByDateInternalRequestDto 검색 조건
	 * @return List<ReservationDetailAllInternalResponseDto>> 예약 목록 정보
	 */
	@PostMapping("/reservations/statistics/date")
	ResponseEntity<ResponseDto<List<ReservationDetailAllInternalResponseDto>>> getListReservationByDate(
		@RequestBody ReservationListByDateInternalRequestDto reservationListByDateInternalRequestDto) {

		List<ReservationDetailAllInternalResponseDto> reservationDetailInternalResponseDtos =
			reservationService.getListReservationByDate(reservationListByDateInternalRequestDto);

		ResponseDto<List<ReservationDetailAllInternalResponseDto>> responseDto = ResponseDto.<List<ReservationDetailAllInternalResponseDto>>builder()
			.status(HttpStatus.OK.value())
			.message(reservationListByDateInternalRequestDto.getYear() + "년 "
				+ reservationListByDateInternalRequestDto.getMonth() + "월 예약 목록 정보")
			.data(reservationDetailInternalResponseDtos)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 사용자 최근 1년 예약 목록 조회 API
	 *
	 * @param reservationListByUserIdAndDateInternalRequestDto 검색 조건
	 * @return List<ReservationDetailAllInternalResponseDto>> 예약 목록 정보
	 */
	@PostMapping("/reservations/statistics/user")
	ResponseEntity<ResponseDto<List<ReservationDetailAllInternalResponseDto>>> getListReservationByUserIdAndDate(
		@RequestBody ReservationListByUserIdAndDateInternalRequestDto reservationListByUserIdAndDateInternalRequestDto) {

		List<ReservationDetailAllInternalResponseDto> reservationDetailInternalResponseDtos =
			reservationService.getListReservationByUserIdAndDate(reservationListByUserIdAndDateInternalRequestDto);

		ResponseDto<List<ReservationDetailAllInternalResponseDto>> responseDto = ResponseDto.<List<ReservationDetailAllInternalResponseDto>>builder()
			.status(HttpStatus.OK.value())
			.message("최근 12개월 예약 목록 정보")
			.data(reservationDetailInternalResponseDtos)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 예약 url로 식당 id 가져오기 API
	 *
	 * @param reservationUrl
	 * @return
	 */
	@GetMapping("/reservations/{reservationUrl}/restaurant-id")
	ResponseEntity<ResponseDto<ReservationIdRestaurantIdDetailInternalResponseDto>> getDetailRestaurantIdByUrl(
		@PathVariable(name = "reservationUrl") String reservationUrl) {

		ReservationIdRestaurantIdDetailInternalResponseDto dto = null;

		Reservation reservation = reservationRepository.findByReservationUrl(reservationUrl)
			.orElse(null);
		if (reservation != null) {
			dto = ReservationIdRestaurantIdDetailInternalResponseDto.builder()
				.reservationId(reservation.getReservationId())
				.restaurantId(reservation.getRestaurantId())
				.build();
		}

		ResponseDto<ReservationIdRestaurantIdDetailInternalResponseDto> responseDto = ResponseDto.<ReservationIdRestaurantIdDetailInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("해당 예약의 식당 id 정보")
			.data(dto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);

	}

	/**
	 * 예약된 테이블 목록 조회 API
	 * @param reservedTableSearchInternalRequestDto 필터링 조건
	 * @return 예약된 테이블 목록 정보
	 */
	@PostMapping("/reservations-table/search")
	ResponseEntity<ResponseDto<List<ReservationTableDetailInternalResponseDto>>> getReservationTablesByFilter(
		@RequestBody
		ReservedTableSearchInternalRequestDto reservedTableSearchInternalRequestDto) {

		List<ReservationTable> reservationTables = reservationTableRepository.findReservedTables(
			reservedTableSearchInternalRequestDto.getRestaurantId(),
			reservedTableSearchInternalRequestDto.getReservationDate(),
			reservedTableSearchInternalRequestDto.getStartTime(),
			reservedTableSearchInternalRequestDto.getEndTime()
		);

		List<ReservationTableDetailInternalResponseDto> tableList = reservationTables.stream()
			.map(reservationTable -> ReservationTableDetailInternalResponseDto.builder()
				.reservationTableId(reservationTable.getReservationTableId()) // ReservationTable의 ID
				.tableId(reservationTable.getTableId()) // Table ID
				.reservationId(reservationTable.getReservation().getReservationId()) // Reservation ID (객체 관계에서 가져오기)
				.startTime(reservationTable.getReservation().getStartTime()) // Reservation의 StartTime
				.endTime(reservationTable.getReservation().getEndTime()) // Reservation의 EndTime
				.build())
			.toList();

		ResponseDto<List<ReservationTableDetailInternalResponseDto>> responseDto = ResponseDto.<List<ReservationTableDetailInternalResponseDto>>builder()
			.status(HttpStatus.OK.value())
			.message("해당 예약의 식당 id 정보")
			.data(tableList)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);

	}

	/**
	 * 해당 채팅의 예약, 예약자 정보 가져오기 API
	 *
	 * @param reservationUrl
	 * @param participantId
	 * @return
	 */
	@GetMapping("/reservations/{reservationUrl}/participant/{participantId}")
	ResponseEntity<ResponseDto<ReservationReservationParticipantInternalResponseDto>> getDetailReservationReservationParticipantByUrlId(
		@PathVariable(name = "reservationUrl") String reservationUrl,
		@PathVariable(name = "participantId") Long participantId) {

		ReservationReservationParticipantInternalResponseDto dto = null;

		Reservation reservation = reservationRepository.findByReservationUrl(reservationUrl)
			.orElse(null);

		ReservationParticipant reservationParticipant = reservationParticipantRepository.findByReservationParticipantId(
				participantId)
			.orElse(null);

		if (reservation != null && reservationParticipant != null &&
			reservationParticipant.getReservation().getReservationId() == reservation.getReservationId()) {
			dto = ReservationReservationParticipantInternalResponseDto.builder()
				.reservationId(reservation.getReservationId())
				.reservationUrl(reservation.getReservationUrl())
				.restaurantId(reservation.getRestaurantId())
				.reservationParticipantId(reservationParticipant.getReservationParticipantId())
				.reservationParticipantNickname(reservationParticipant.getReservationParticipantNickName())
				.build();
		}

		ResponseDto<ReservationReservationParticipantInternalResponseDto> responseDto = ResponseDto.<ReservationReservationParticipantInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("해당 채팅의 예약 및 예약자 정보")
			.data(dto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 예약 url로 예약 id 가져오기 API
	 *
	 * @param reservationUrl
	 * @return
	 */
	@GetMapping("/reservations/{reservationUrl}/reservation-id")
	ResponseEntity<ResponseDto<ReservationIdDetailInternalResponseDto>> getDetailReservationIdByUrl(
		@PathVariable(name = "reservationUrl") String reservationUrl) {

		ReservationIdDetailInternalResponseDto dto = null;

		Reservation reservation = reservationRepository.findByReservationUrl(reservationUrl)
			.orElse(null);
		if (reservation != null) {
			dto = ReservationIdDetailInternalResponseDto.builder()
				.reservationId(reservation.getReservationId())
				.reservationUrl(reservation.getReservationUrl())
				.build();
		}

		ResponseDto<ReservationIdDetailInternalResponseDto> responseDto = ResponseDto.<ReservationIdDetailInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("해당 url 예약의 예약 id 정보")
			.data(dto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);

	}

	/**
	 * 예약 url로 예약 id 가져오기 API (lock)
	 *
	 * @param reservationUrl
	 * @return
	 */
	@Transactional
	@GetMapping("/reservations/{reservationUrl}/reservation-id/lock")
	ResponseEntity<ResponseDto<ReservationIdDetailLockInternalResponseDto>> getDetailReservationIdLockByUrl(
		@PathVariable(name = "reservationUrl") String reservationUrl) {

		ReservationIdDetailLockInternalResponseDto dto = null;
		Reservation reservation = reservationRepository.findByReservationUrlWithLock(reservationUrl)
			.orElse(null);

		if (reservation != null) {
			dto = ReservationIdDetailLockInternalResponseDto.builder()
				.reservationId(reservation.getReservationId())
				.reservationUrl(reservation.getReservationUrl())
				.restaurantId(reservation.getRestaurantId())
				.build();
		}

		ResponseDto<ReservationIdDetailLockInternalResponseDto> responseDto = ResponseDto.<ReservationIdDetailLockInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("해당 url 예약의 예약 id 정보(lock)")
			.data(dto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);

	}

	/**
	 * 주문자 id로 주문자 정보 불러오기(id, nickname)
	 *
	 * @param participantId
	 * @return
	 */
	@GetMapping("/reservations/participants/{participantId}")
	ResponseEntity<ResponseDto<OrderParticipantDetailInternalResponseDto>> getDetailOrderParticipantById(
		@PathVariable(name = "participantId") Long participantId) {

		OrderParticipantDetailInternalResponseDto dto = null;

		ReservationParticipant reservationParticipant = reservationParticipantRepository.findByReservationParticipantId(
				participantId)
			.orElse(null);
		if (reservationParticipant != null) {
			dto = OrderParticipantDetailInternalResponseDto.builder()
				.reservationParticipantId(reservationParticipant.getReservationParticipantId())
				.reservationParticipantNickname(reservationParticipant.getReservationParticipantNickName())
				.build();
		}

		ResponseDto<OrderParticipantDetailInternalResponseDto> responseDto = ResponseDto.<OrderParticipantDetailInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("해당 주문자 id의 참가자 정보")
			.data(dto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);

	}

	/**
	 * share data 정보 불러오기
	 *
	 * @param reservationUrl
	 * @return
	 */
	@GetMapping("/reservations/{reservationUrl}/share-data")
	ResponseEntity<ResponseDto<ReservationShareDataDetailInternalResponseDto>> getDetailReservationShareDataByUrl(
		@PathVariable(name = "reservationUrl") String reservationUrl) {

		ReservationShareDataDetailInternalResponseDto dto = null;
		Reservation reservation = reservationRepository.findByReservationUrl(reservationUrl)
			.orElse(null);

		if (reservation != null) {
			dto = ReservationShareDataDetailInternalResponseDto.builder()
				.reservationId(reservation.getReservationId())
				.reservationDate(reservation.getReservationDate())
				.restaurantId(reservation.getRestaurantId())
				.startTime(reservation.getStartTime())
				.endTime(reservation.getEndTime())
				.build();
		}

		ResponseDto<ReservationShareDataDetailInternalResponseDto> responseDto = ResponseDto.<ReservationShareDataDetailInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("share data 정보")
			.data(dto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 금일 예약 정보 불러오기
	 *
	 * @param restaurantId 매장 id
	 * @return 금일 예약 통계 정보
	 */
	@GetMapping("/reservations/restaurants/{restaurantId}/today")
	ResponseEntity<ResponseDto<DailyReservationStatisticInternalResponseDto>> getDailyReservation(
		@PathVariable(name = "restaurantId") Long restaurantId) {

		DailyReservationStatisticInternalResponseDto dto = reservationService.getDailyReservation(restaurantId);

		ResponseDto<DailyReservationStatisticInternalResponseDto> responseDto = ResponseDto.<DailyReservationStatisticInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("금일 예약 통계 정보")
			.data(dto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

}
