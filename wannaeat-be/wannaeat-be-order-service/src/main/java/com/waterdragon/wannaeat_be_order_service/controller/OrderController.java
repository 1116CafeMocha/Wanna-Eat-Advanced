package com.waterdragon.wannaeat_be_order_service.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_order_service.client.UserServiceClient;
import com.waterdragon.wannaeat_be_order_service.dto.request.OrderServeRequestDto;
import com.waterdragon.wannaeat_be_order_service.dto.response.ManagerReservationDetailResponseDto;
import com.waterdragon.wannaeat_be_order_service.dto.response.OrderServeResponseDto;
import com.waterdragon.wannaeat_be_order_service.dto.response.ResponseDto;
import com.waterdragon.wannaeat_be_order_service.exception.error.UserNotFoundException;
import com.waterdragon.wannaeat_be_order_service.service.OrderService;

import io.swagger.v3.oas.annotations.Operation;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class OrderController {

	private final OrderService orderService;
	private final UserServiceClient userServiceClient;

	/**
	 * 서빙 처리 요청 API
	 *
	 * @param orderServeRequestDto 서빙할 주문 ID 리스트가 담긴 요청 객체
	 * @return ResponseDto<OrderServeResponseDto> 서빙 처리 결과를 담은 응답 객체
	 */
	@Operation(summary = "서빙 처리 요청 API")
	@PostMapping("/orders/reservation/{reservationId}/serve")
	public ResponseEntity<ResponseDto<OrderServeResponseDto>> serveOrder(
		@Valid @RequestBody OrderServeRequestDto orderServeRequestDto,
		@PathVariable(name = "reservationId") Long reservationId,
		@RequestHeader(name = "userId") String userId) {

		if (!userServiceClient.validateUser((Long.parseLong(userId)))) {
			throw new UserNotFoundException("해당 유저가 존재하지 않습니다. userId : " + userId);
		}

		// 서빙 처리 후 결과를 반환
		OrderServeResponseDto orderServeResponseDto = orderService.serveOrder(reservationId, orderServeRequestDto);

		// 응답 객체 생성
		ResponseDto<OrderServeResponseDto> responseDto = ResponseDto.<OrderServeResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("서빙이 성공적으로 처리되었습니다.")
			.data(orderServeResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 사업자용 예약 상세조회 API
	 *
	 * @param reservationId 예약 ID
	 * @return ResponseDto<ManagerReservationDetailResponseDto> 예약 상세 정보를 담은 응답 객체
	 */
	@Operation(summary = "사업자용 예약 상세조회 API")
	@GetMapping("/orders/manager/reservation/{reservationId}")
	public ResponseEntity<ResponseDto<ManagerReservationDetailResponseDto>> getReservationListByManager(
		@PathVariable(name = "reservationId") Long reservationId,
		@RequestHeader(name = "userId") String userId) {

		if (!userServiceClient.validateUser((Long.parseLong(userId)))) {
			throw new UserNotFoundException("해당 유저가 존재하지 않습니다. userId : " + userId);
		}

		// 예약 상세 정보 조회
		ManagerReservationDetailResponseDto reservationDetail = orderService.getReservationListByManager(
			reservationId);

		// 응답 객체 생성
		ResponseDto<ManagerReservationDetailResponseDto> responseDto = ResponseDto.<ManagerReservationDetailResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("예약 상세 정보가 성공적으로 조회되었습니다.")
			.data(reservationDetail)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}
}
