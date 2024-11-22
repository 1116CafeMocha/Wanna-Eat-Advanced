package com.waterdragon.wannaeat_be_user_service.service;

import java.util.Map;

import com.waterdragon.wannaeat_be_user_service.dto.external.request.FcmTokenEditRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.external.request.PhoneCodeSendRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.external.request.PhoneCodeVerifyRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.external.request.UserNicknameEditRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.external.request.UserPaymentPasswordEditRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.external.request.UserSignupRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.external.response.UserDetailResponseDto;
import com.waterdragon.wannaeat_be_user_service.dto.internal.response.detail.UserDetailRoleInternalResponseDto;
import com.waterdragon.wannaeat_be_user_service.dto.internal.response.list.UserListGenderAndAgeStatisticInternalResponseDto;

import jakarta.servlet.http.HttpServletResponse;

public interface UserService {

	UserDetailResponseDto getDetailMyUser(Long userId);

	void signout(Long userId, HttpServletResponse response);

	void signup(Long userId, UserSignupRequestDto userSignupRequestDto);

	void editUserNickname(Long userId, UserNicknameEditRequestDto userEditRequestDto);

	void editUserPaymentPassword(Long userId, UserPaymentPasswordEditRequestDto userPaymentPasswordEditRequestDto);

	void checkNicknameDuplicate(String nickname);

	void sendPhoneAuthenticationCode(PhoneCodeSendRequestDto phoneCodeSendRequestDto);

	void verifyPhoneAuthenticationCode(PhoneCodeVerifyRequestDto phoneCodeSendRequestDto);

	void editFcmToken(Long userId, FcmTokenEditRequestDto fcmTokenEditRequestDto);

	UserDetailRoleInternalResponseDto getRoleByUserId(Long userId);

	UserListGenderAndAgeStatisticInternalResponseDto getListGenderAndAgeStatistic(Map<Long, Integer> userIds);
}
