package com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.request.list;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderListByReservationIdInternalRequestDto {

	List<Long> reservationIds;

}