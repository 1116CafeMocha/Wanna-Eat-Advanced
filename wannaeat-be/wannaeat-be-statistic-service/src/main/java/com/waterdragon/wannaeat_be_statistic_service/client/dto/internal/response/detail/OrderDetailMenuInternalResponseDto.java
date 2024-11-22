package com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.detail;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderDetailMenuInternalResponseDto {

	private Long orderId;

	private Long reservationId;

	private Long menuId;

	private int totalCnt;

	private int servedCnt;

	private int paidCnt;

}