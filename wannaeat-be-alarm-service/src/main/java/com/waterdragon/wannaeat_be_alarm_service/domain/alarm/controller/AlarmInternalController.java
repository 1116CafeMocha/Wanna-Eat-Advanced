package com.waterdragon.wannaeat_be_alarm_service.domain.alarm.controller;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.request.register.AlarmFcmSendRequestInternalDto;
import com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.request.register.AlarmRegisterRequestInternalDto;
import com.waterdragon.wannaeat_be_alarm_service.domain.alarm.service.AlarmService;
import com.waterdragon.wannaeat_be_alarm_service.util.FcmUtil;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/internal")
public class AlarmInternalController {

	private final AlarmService alarmService;
	private final FcmUtil fcmUtil;

	@PostMapping("/alarms")
	public void registerAlarm(@RequestBody AlarmRegisterRequestInternalDto alarmRegisterRequestInternalDto) {
		alarmService.registerAlarm(alarmRegisterRequestInternalDto);
	}

	@PostMapping("/alarms/fcm")
	public void sendFcm(@RequestBody AlarmFcmSendRequestInternalDto alarmFcmSendRequestInternalDto) {
		fcmUtil.sendFcm(alarmFcmSendRequestInternalDto);
	}
}
