package com.waterdragon.wannaeat_be_alarm_service.domain.alarm.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.waterdragon.wannaeat_be_alarm_service.domain.alarm.domain.Alarm;

public interface AlarmRepository extends JpaRepository<Alarm, Long> {

	Optional<List<Alarm>> findByUserId(Long userId);

}
