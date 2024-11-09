package com.waterdragon.wannaeat_be_user_service.service;

import org.springframework.stereotype.Service;

import com.waterdragon.wannaeat_be_user_service.auth.jwt.service.JwtService;
import com.waterdragon.wannaeat_be_user_service.domain.User;
import com.waterdragon.wannaeat_be_user_service.dto.external.response.UserDetailResponseDto;
import com.waterdragon.wannaeat_be_user_service.exception.error.UserNotFoundException;
import com.waterdragon.wannaeat_be_user_service.repository.UserRepository;

import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

	private final JwtService jwtService;
	private final UserRepository userRepository;

	/**
	 * 로그인 유저 정보를 받아오는 메소드
	 *
	 * @return 로그인 유저 정보
	 */
	@Override
	public UserDetailResponseDto getDetailMyUser(Long userId) {

		User user = userRepository.findByUserId(userId)
			.orElseThrow(() -> new UserNotFoundException("해당 id의 유저가 존재하지 않음. userId : " + userId));

		return UserDetailResponseDto.builder()
			.userId(user.getUserId())
			.email(user.getEmail())
			.nickname(user.getNickname())
			.phone(user.getPhone())
			.role(user.getRole())
			.socialType(user.getSocialType())
			.build();
	}

	/**
	 * 로그아웃 메소드
	 * DB의 Refresh와 FcmToken을 삭제, 헤더와 쿠키의 Access, RefreshToken 삭제
	 *
	 * @param response 응답 객체
	 */
	@Override
	public void signout(Long userId, HttpServletResponse response) {

		User user = userRepository.findByUserId(userId)
			.orElseThrow(() -> new UserNotFoundException("해당 id의 유저가 존재하지 않음. userId : " + userId));

		// DB의 RefreshToken 삭제
		user.getUserToken().removeTokens();
		userRepository.save(user);

		// 헤더의 AccessToken과 쿠키의 RefreshToken 삭제
		jwtService.removeAccessToken(response);
		jwtService.removeRefreshTokenCookie(response);

	}
}
