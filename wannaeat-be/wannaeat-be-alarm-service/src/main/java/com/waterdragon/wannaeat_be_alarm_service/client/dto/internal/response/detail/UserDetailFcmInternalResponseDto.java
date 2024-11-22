package com.waterdragon.wannaeat_be_alarm_service.client.dto.internal.response.detail;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class UserDetailFcmInternalResponseDto {
	private Long userId;
	private String fcmToken;
}
