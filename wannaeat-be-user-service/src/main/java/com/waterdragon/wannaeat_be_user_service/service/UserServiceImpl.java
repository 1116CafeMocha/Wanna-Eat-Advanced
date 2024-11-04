package com.waterdragon.wannaeat_be_user_service.service;

import org.springframework.stereotype.Service;

import com.waterdragon.wannaeat_be_user_service.domain.User;
import com.waterdragon.wannaeat_be_user_service.dto.response.UserDetailResponseDto;
import com.waterdragon.wannaeat_be_user_service.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

	private final UserRepository userRepository;

	/**
	 * 로그인 유저 정보를 받아오는 메소드
	 *
	 * @return 로그인 유저 정보
	 */
	@Override
	public UserDetailResponseDto getDetailMyUser(Long id) {

		User user = userRepository.findByUserId(id).get();

		return UserDetailResponseDto.builder()
			.userId(user.getUserId())
			.email(user.getEmail())
			.nickname(user.getNickname())
			.phone(user.getPhone())
			.role(user.getRole())
			.socialType(user.getSocialType())
			.build();
	}
}
