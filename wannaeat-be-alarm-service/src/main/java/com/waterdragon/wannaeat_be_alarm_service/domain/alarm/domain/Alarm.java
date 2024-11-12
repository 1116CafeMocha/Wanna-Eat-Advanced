package com.waterdragon.wannaeat_be_alarm_service.domain.alarm.domain;

import java.time.LocalDateTime;

import com.waterdragon.wannaeat_be_alarm_service.domain.alarm.domain.enums.AlarmType;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
@Table(name = "alarms")
public class Alarm {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "alarm_id")
	private Long alarmId;

	@JoinColumn(name = "user_id", nullable = false)
	private Long userId;

	@JoinColumn(name = "menu_id", nullable = true)
	private Long menuId;

	@JoinColumn(name = "reservation_id", nullable = false)
	private Long reservationId;

	@Enumerated(EnumType.STRING)
	@Column(name = "alarm_type", nullable = false)
	private AlarmType type;

	@Builder.Default
	@Column(name = "regist_time", nullable = false)
	private LocalDateTime registTime = LocalDateTime.now();

}
