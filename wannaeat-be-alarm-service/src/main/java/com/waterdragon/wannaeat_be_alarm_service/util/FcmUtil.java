package com.waterdragon.wannaeat_be_alarm_service.util;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.google.firebase.messaging.FirebaseMessaging;
import com.google.firebase.messaging.FirebaseMessagingException;
import com.google.firebase.messaging.Message;
import com.waterdragon.wannaeat_be_alarm_service.client.RestaurantServiceClient;
import com.waterdragon.wannaeat_be_alarm_service.client.UserServiceClient;
import com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.request.register.AlarmFcmSendRequestInternalDto;
import com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.response.detail.UserDetailFcmInternalResponseDto;
import com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.response.list.RestaurantListTableNumberInternalResponseDto;
import com.waterdragon.wannaeat_be_alarm_service.response.ResponseDto;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class FcmUtil {

	private final UserServiceClient userServiceClient;
	private final RestaurantServiceClient restaurantServiceClient;

	public void sendFcm(AlarmFcmSendRequestInternalDto alarmFcmSendRequestInternalDto) {

		ResponseEntity<ResponseDto<UserDetailFcmInternalResponseDto>> fcmEntity =
			userServiceClient.getUserFcmByUserId(alarmFcmSendRequestInternalDto.getUserId());

		String fcmToken = null;
		if (fcmEntity.getStatusCode().value() == 200 && fcmEntity.getBody() != null) {
			ResponseDto<UserDetailFcmInternalResponseDto> responseDto = fcmEntity.getBody();
			if (responseDto.getData() != null) {
				fcmToken = responseDto.getData().getFcmToken();
			}
		}
		if (fcmToken == null) {
			return;
		}

		String tableNumbers = "";
		if (alarmFcmSendRequestInternalDto.getReservationId() != null) {
			List<Integer> tableIds = null;
			// 테이블 번호들을 추출하여 문자열로 변환
			ResponseEntity<ResponseDto<RestaurantListTableNumberInternalResponseDto>> responseEntity =
				restaurantServiceClient.getListRestaurantTableNumberByRestaurantId(
					alarmFcmSendRequestInternalDto.getReservationId());

			if (responseEntity.getStatusCode().value() == 200 && responseEntity.getBody() != null) {
				ResponseDto<RestaurantListTableNumberInternalResponseDto> responseDto = responseEntity.getBody();
				if (responseDto.getData() != null) {
					tableIds = responseDto.getData().getTableNumbers();
				}
			}

			if (tableIds != null) {
				// 테이블 번호를 콤마로 구분된 문자열로 변환
				tableNumbers = tableIds.stream()
					.map(String::valueOf)
					.collect(Collectors.joining(", "));
			}
		}

		Message message = Message.builder()
			.setToken(fcmToken)
			.putData("title", "[머물래] " + alarmFcmSendRequestInternalDto.getAlarmType().getKey())
			.putData("content", tableNumbers + alarmFcmSendRequestInternalDto.getAlarmType().getMessage())
			.build();
		try {
			FirebaseMessaging.getInstance().send(message);

		} catch (FirebaseMessagingException exception) {
			log.error("Fcm 메시지 전송 실패 : {}", exception.getMessage());
		}
	}
}
