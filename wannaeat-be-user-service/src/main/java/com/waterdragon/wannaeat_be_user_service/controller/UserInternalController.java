package com.waterdragon.wannaeat_be_user_service.controller;

import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_user_service.domain.User;
import com.waterdragon.wannaeat_be_user_service.dto.external.response.ResponseDto;
import com.waterdragon.wannaeat_be_user_service.dto.internal.response.detail.UserDetailIdNameInternalResponseDto;
import com.waterdragon.wannaeat_be_user_service.dto.internal.response.detail.UserDetailRoleInternalResponseDto;
import com.waterdragon.wannaeat_be_user_service.repository.UserRepository;
import com.waterdragon.wannaeat_be_user_service.service.UserService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/internal")
public class UserInternalController {

	private final UserService userService;
	private final UserRepository userRepository;

	@GetMapping("/users/{userId}/role")
	public ResponseEntity<ResponseDto<UserDetailRoleInternalResponseDto>> getUserRoleByUserId(
		@PathVariable Long userId) {

		ResponseDto<UserDetailRoleInternalResponseDto> responseDto = ResponseDto.<UserDetailRoleInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("유저 권한 정보")
			.data(userService.getRoleByUserId(userId))
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	@GetMapping("/users/{userId}/validate")
	public boolean validateUser(@PathVariable Long userId) {
		Optional<User> user = userRepository.findByUserId(userId);
		return user.isPresent();

	}

	@GetMapping("/users/{userId}/name")
	public ResponseEntity<ResponseDto<UserDetailIdNameInternalResponseDto>> getUserNameByUserId(
		@PathVariable Long userId) {

		Optional<User> user = userRepository.findById(userId);
		String nickname = user.map(User::getNickname).orElse(null);
		UserDetailIdNameInternalResponseDto userDetailIdNameInternalResponseDto = UserDetailIdNameInternalResponseDto.builder()
			.userId(userId)
			.nickname(nickname)
			.build();

		ResponseDto<UserDetailIdNameInternalResponseDto> responseDto = ResponseDto.<UserDetailIdNameInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("유저 닉네임 정보")
			.data(userDetailIdNameInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	

}
