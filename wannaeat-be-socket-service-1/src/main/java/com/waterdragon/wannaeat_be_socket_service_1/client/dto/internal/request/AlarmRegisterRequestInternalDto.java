package com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.request;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AlarmRegisterRequestInternalDto {

	private Long userId;

	private Long reservationId;

	private Long menuId;

	private String alarmType;

}
