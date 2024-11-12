package com.waterdragon.wannaeat_be_alarm_service.domain.alarm.dto.external.response.list;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

import com.waterdragon.wannaeat_be_alarm_service.domain.alarm.domain.enums.AlarmType;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AlarmGetResponseDto {

	private Long alarmId;
	private String alarmType;
	private Long reservationId;
	private String menuName;
	private String imageUrl;
	private int memberCnt;  // 예약 인원 추가
	private String registTime;

	public AlarmGetResponseDto(Long alarmId, AlarmType alarmType, Long reservationId, String menuName, String imageUrl,
		int memberCnt,
		LocalDateTime registTime) {
		this.alarmType = alarmType.name();
		this.reservationId = reservationId;
		this.menuName = menuName;
		this.imageUrl = imageUrl;
		this.memberCnt = memberCnt;

		// LocalDateTime을 원하는 형식으로 String 변환
		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
		this.registTime = registTime.format(formatter);
	}
}
