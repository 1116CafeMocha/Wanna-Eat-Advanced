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

	/**
	 * 토큰 재발급 요청 API
	 *
	 * @return
	 */
	@Operation(summary = "사용자 토큰 재발급 요청 API")
	@GetMapping("/users/reissue")
	public ResponseEntity<ResponseDto<Void>> reissueToken() {

		ResponseDto<Void> responseDto = ResponseDto.<Void>builder()
			.status(HttpStatus.OK.value())
			.message("Token이 발급되었습니다.")
			.data(null)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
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
