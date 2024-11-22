package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.detail;

import java.time.LocalDate;
import java.util.List;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ManagerReservationSummaryResponseDto {

	private LocalDate reservationDate;

	List<ReservationSummaryResponseDto> reservations;

}
