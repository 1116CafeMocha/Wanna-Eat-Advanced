package com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.request.register;

import com.waterdragon.wannaeat_be_alarm_service.domain.alarm.domain.enums.AlarmType;

import lombok.Getter;

@Getter
public class AlarmFcmSendRequestInternalDto {

	private Long userId;

	private Long reservationId;

	private AlarmType alarmType;

}
