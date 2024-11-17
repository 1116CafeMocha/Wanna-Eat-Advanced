package com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrderBillDetailInternalResponseDto {

	private Long orderId;

	private Long reservationId;

	private Long menuId;
	private String menuName;
	private String menuImage;
	private int menuPrice;

	private Long reservationParticipantId;
	private String reservationParticipantNickname;

	private int totalCnt;
	private int paidCnt;

}