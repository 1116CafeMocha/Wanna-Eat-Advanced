package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.dto.external.response.list;

import java.util.List;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.dto.external.response.detail.UserLikeDetailResponseDto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class UserLikeListResponseDto {
	List<UserLikeDetailResponseDto> userLikeDetailResponseDtos;
}
