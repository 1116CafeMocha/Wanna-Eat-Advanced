package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.response.detail;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Getter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class ReservationDetailMemberCountInternalResponseDto {

	private int memberCnt;

}
