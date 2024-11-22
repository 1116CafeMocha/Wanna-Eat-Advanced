package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.response.detail;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ManagerReservationDetailResponseDto {
	private String reservationDate;
	private String reservationStartTime;
	private String reservationEndTime;
	private int memberCnt;
	private String memberName;
	private boolean allPaymentsCompleted;
	List<Integer> tableList;
	private List<ReservationMenuResponseDto> reservationMenuList;
}
