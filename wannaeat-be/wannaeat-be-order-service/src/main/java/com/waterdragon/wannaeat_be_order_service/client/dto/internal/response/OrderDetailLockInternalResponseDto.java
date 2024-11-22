package com.waterdragon.wannaeat_be_order_service.client.dto.internal.response;

import com.fasterxml.jackson.annotation.JsonAnyGetter;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderDetailLockInternalResponseDto {

	private Long orderId;
	private int totalCnt;
	private int paidCnt;

	private Long menuId;
	private String menuName;
}
