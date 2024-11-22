package com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.detail;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.experimental.SuperBuilder;

@Getter
@SuperBuilder
@AllArgsConstructor
public class UserDetailIdNameInternalResponseDto {

	private Long userId;

	private String nickname;
}
