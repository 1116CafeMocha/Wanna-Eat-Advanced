package com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.request;

import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.domain.enums.AlarmType;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AlarmFcmSendRequestInternalDto {

	private Long userId;

	private Long reservationId;

	private AlarmType alarmType;

}
