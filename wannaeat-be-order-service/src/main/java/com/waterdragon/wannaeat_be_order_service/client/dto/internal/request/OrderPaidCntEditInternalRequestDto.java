package com.waterdragon.wannaeat_be_order_service.client.dto.internal.request;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderPaidCntEditInternalRequestDto {

	@NotNull(message = "orderId는 필수 입력값입니다.")
	Long orderId;
	@NotNull(message = "paidMenuCnt는 필수 입력값입니다.")
	Integer paidMenuCnt;
}
