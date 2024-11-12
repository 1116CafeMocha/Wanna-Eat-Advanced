package com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.request.register;

import com.waterdragon.wannaeat_be_reservation_service.client.enums.AlarmType;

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

	private AlarmType alarmType;

}
