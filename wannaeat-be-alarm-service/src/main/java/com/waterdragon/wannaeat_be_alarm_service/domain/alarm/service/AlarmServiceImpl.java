package com.waterdragon.wannaeat_be_alarm_service.domain.alarm.service;

import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.waterdragon.wannaeat_be_alarm_service.client.ReservationClient;
import com.waterdragon.wannaeat_be_alarm_service.client.RestaurantServiceClient;
import com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.request.list.RestaurantListMenuNameImageInternalRequestDto;
import com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.request.register.AlarmRegisterRequestInternalDto;
import com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.response.list.RestaurantListMenuNameImageInternalResponseDto;
import com.waterdragon.wannaeat_be_alarm_service.domain.alarm.domain.Alarm;
import com.waterdragon.wannaeat_be_alarm_service.domain.alarm.dto.external.response.list.AlarmGetResponseDto;
import com.waterdragon.wannaeat_be_alarm_service.domain.alarm.repository.AlarmRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class AlarmServiceImpl implements AlarmService {

	private final AlarmRepository alarmRepository;
	private final RestaurantServiceClient restaurantServiceClient;
	private final ReservationClient reservationClient;

	@Override
	public void registerAlarm(AlarmRegisterRequestInternalDto alarmRegisterRequestInternalDto) {
		alarmRepository.save(Alarm.builder()
			.userId(alarmRegisterRequestInternalDto.getUserId())
			.menuId(alarmRegisterRequestInternalDto.getMenuId())
			.reservationId(alarmRegisterRequestInternalDto.getReservationId())
			.type(alarmRegisterRequestInternalDto.getAlarmType())
			.build());
	}

	@Override
	public List<AlarmGetResponseDto> getListAlarmByUserId(Long userId) {
		List<AlarmGetResponseDto> alarmResponseDtos = new ArrayList<>();
		Optional<List<Alarm>> alarms = alarmRepository.findByUserId(userId);
		if (alarms.isEmpty()) {
			return alarmResponseDtos;
		}

		List<Alarm> alarmList = alarms.get();
		if (alarmList.isEmpty()) {
			return alarmResponseDtos;
		}
		List<Long> menus = alarmList.stream()
			.map(Alarm::getMenuId) // 각 Alarm의 menuId를 추출
			.filter(Objects::nonNull) // null인 menuId를 제외
			.distinct() // 중복된 menuId 제거
			.toList(); // 결과를 List로 수집

		RestaurantListMenuNameImageInternalResponseDto menuInfos = restaurantServiceClient.getListMenuNameImageByMenuId(
			new RestaurantListMenuNameImageInternalRequestDto(menus)
		).getBody().getData();

		DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

		// AlarmGetResponseDto 리스트 생성

		return alarmList.stream()
			.map(alarm -> AlarmGetResponseDto.builder()
				.alarmId(alarm.getAlarmId())
				.alarmType(alarm.getType().name())
				.reservationId(alarm.getReservationId())
				.menuName(menuInfos.getMenuNames().get(alarm.getMenuId())) // Alarm 객체에 있는 menuName 설정
				.imageUrl(menuInfos.getMenuImages().get(alarm.getMenuId())) // menuId에 해당하는 이미지 URL 설정
				.memberCnt(reservationClient.getReservationMemberCountByReservationId(alarm.getReservationId())
					.getBody()
					.getData()
					.getMemberCnt()) // 예약 인원 설정
				.registTime(alarm.getRegistTime().format(formatter)) // 등록 시간 설정
				.build()
			)
			.toList();

	}
}
