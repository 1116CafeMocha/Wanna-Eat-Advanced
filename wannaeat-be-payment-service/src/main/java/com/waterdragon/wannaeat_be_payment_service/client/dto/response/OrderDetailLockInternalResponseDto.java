package com.waterdragon.wannaeat_be_payment_service.client.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderDetailLockInternalResponseDto {

	private Long orderId;
	private int totalCnt;
	private int paidCnt;
	private Long menuId;

	@Setter
	private String menuName;
}
