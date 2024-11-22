package com.waterdragon.wannaeat_be_alarm_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.response.list.ReservationDetailMemberCountInternalResponseDto;
import com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.response.list.ReservationListTableNumberInternalResponseDto;
import com.waterdragon.wannaeat_be_alarm_service.response.ResponseDto;

@FeignClient(name = "reservation-service")
public interface ReservationClient {

	@GetMapping("internal/reservations/{reservationId}/member-count")
	ResponseEntity<ResponseDto<ReservationDetailMemberCountInternalResponseDto>> getReservationMemberCountByReservationId(
		@PathVariable Long reservationId);

	@GetMapping("internal/reservations/{reservationId}/table")
	ResponseEntity<ResponseDto<ReservationListTableNumberInternalResponseDto>> getReservationTableNumberByReservationId(
		@PathVariable Long reservationId);

}
