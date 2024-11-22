package com.waterdragon.wannaeat_be_alarm_service.domain.alarm.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_alarm_service.domain.alarm.dto.external.response.list.AlarmGetResponseDto;
import com.waterdragon.wannaeat_be_alarm_service.domain.alarm.service.AlarmService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/alarms")
public class AlarmController {

	private final AlarmService alarmService;

	/**
	 * 매장 알림 목록을 조회하는 API
	 * @param userId 사용자 id
	 * @return 알림 목록
	 */
	@GetMapping("")
	public List<AlarmGetResponseDto> getListAlarmByUserId(@RequestHeader(name = "userId") Long userId) {
		return alarmService.getListAlarmByUserId(userId);
	}
}
