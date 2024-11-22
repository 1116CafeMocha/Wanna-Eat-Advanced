package com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.request.register;

import com.waterdragon.wannaeat_be_alarm_service.domain.alarm.domain.enums.AlarmType;

import lombok.Getter;

@Getter
public class AlarmRegisterRequestInternalDto {

	private Long userId;

	private Long reservationId;

	private Long menuId;

	private AlarmType alarmType;

}
