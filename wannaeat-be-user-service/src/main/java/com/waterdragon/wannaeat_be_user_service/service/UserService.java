package com.waterdragon.wannaeat_be_user_service.service;

import com.waterdragon.wannaeat_be_user_service.dto.external.response.UserDetailResponseDto;

import jakarta.servlet.http.HttpServletResponse;

public interface UserService {

	UserDetailResponseDto getDetailMyUser(Long userId);

	void signout(Long userId, HttpServletResponse response);
}
