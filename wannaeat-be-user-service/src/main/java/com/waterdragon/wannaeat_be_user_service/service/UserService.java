package com.waterdragon.wannaeat_be_user_service.service;

import com.waterdragon.wannaeat_be_user_service.dto.response.UserDetailResponseDto;

public interface UserService {

	UserDetailResponseDto getDetailMyUser(Long id);
}
