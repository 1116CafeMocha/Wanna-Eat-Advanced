package com.waterdragon.wannaeat_be_socket_service_1.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.request.AlarmFcmSendRequestInternalDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.request.AlarmRegisterRequestInternalDto;

@FeignClient(name = "alarm-service")
public interface AlarmServiceClient {

	@PostMapping("/internal/alarms")
	void registerAlarm(@RequestBody AlarmRegisterRequestInternalDto alarmRegisterRequestInternalDto);

	@PostMapping("/internal/alarms/fcm")
	void sendFcm(@RequestBody AlarmFcmSendRequestInternalDto alarmFcmSendRequestInternalDto);

}
