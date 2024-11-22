package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.detail;

import java.util.List;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ManagerMainDataResponseDto {

	private List<CurrentReservedTableResponseDto> currentReservedTables;

	private int totalReservationCount;

	private int pastReservationCount;

}
