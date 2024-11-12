package com.waterdragon.wannaeat_be_reservation_service.client;

import org.springframework.cloud.openfeign.FeignClient;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.request.register.AlarmFcmSendRequestInternalDto;
import com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.request.register.AlarmRegisterRequestInternalDto;


@FeignClient(name = "alarm-service")
public interface AlarmServiceClient {

	@PostMapping("/internal/alarms")
	void registerAlarm(@RequestBody AlarmRegisterRequestInternalDto alarmRegisterRequestInternalDto);

	@PostMapping("/internal/alarms/fcm")
	void sendFcm(@RequestBody AlarmFcmSendRequestInternalDto alarmFcmSendRequestInternalDto);
}
