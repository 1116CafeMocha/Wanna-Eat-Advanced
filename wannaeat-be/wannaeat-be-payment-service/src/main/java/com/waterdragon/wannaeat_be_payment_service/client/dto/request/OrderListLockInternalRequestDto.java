package com.waterdragon.wannaeat_be_payment_service.client.dto.request;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderListLockInternalRequestDto {

	private List<Long> orderIds;
}
