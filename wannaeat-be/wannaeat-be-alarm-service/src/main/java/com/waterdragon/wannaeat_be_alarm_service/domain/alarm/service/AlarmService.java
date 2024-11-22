package com.waterdragon.wannaeat_be_alarm_service.domain.alarm.service;

import java.util.List;

import com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.request.register.AlarmRegisterRequestInternalDto;
import com.waterdragon.wannaeat_be_alarm_service.domain.alarm.dto.external.response.list.AlarmGetResponseDto;

public interface AlarmService {

	void registerAlarm(AlarmRegisterRequestInternalDto AlarmRegisterRequestInternalDto);

	List<AlarmGetResponseDto> getListAlarmByUserId(Long userId);
}
