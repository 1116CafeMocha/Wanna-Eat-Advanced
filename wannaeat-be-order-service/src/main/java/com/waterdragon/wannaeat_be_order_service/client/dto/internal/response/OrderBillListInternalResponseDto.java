package com.waterdragon.wannaeat_be_order_service.client.dto.internal.response;

import java.util.List;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class OrderBillListInternalResponseDto {

	List<OrderBillDetailInternalResponseDto> orderBillDetailInternalResponseDtos;
}
