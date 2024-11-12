package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.internal.response.list;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Getter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class ReservationListTableNumberInternalResponseDto {

	private List<Integer> tableNumbers;

}
