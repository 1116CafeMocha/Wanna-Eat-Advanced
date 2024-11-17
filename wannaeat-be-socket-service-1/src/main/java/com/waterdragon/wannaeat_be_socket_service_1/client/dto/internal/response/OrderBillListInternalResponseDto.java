package com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response;

import java.util.List;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class OrderBillListInternalResponseDto {

	List<OrderBillDetailInternalResponseDto> orderBillDetailInternalResponseDtos;
}
