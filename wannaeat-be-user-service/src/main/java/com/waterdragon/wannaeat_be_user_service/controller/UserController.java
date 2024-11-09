package com.waterdragon.wannaeat_be_user_service.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_user_service.dto.response.ResponseDto;
import com.waterdragon.wannaeat_be_user_service.dto.response.UserDetailResponseDto;
import com.waterdragon.wannaeat_be_user_service.service.UserService;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class UserController {

	private final UserService userService;

	@GetMapping("/users/test")
	public String test() {
		return "Hello!";
	}

	@GetMapping("/users")
	public ResponseEntity<ResponseDto<UserDetailResponseDto>> getDetailMyUser(
		@RequestHeader(name = "userId") String userId) {

		UserDetailResponseDto userDetailResponseDto = userService.getDetailMyUser(Long.parseLong(userId));

		ResponseDto<UserDetailResponseDto> responseDto = ResponseDto.<UserDetailResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("로그인 유저 정보")
			.data(userDetailResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

}
