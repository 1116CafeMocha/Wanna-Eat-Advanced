package com.waterdragon.wannaeat_be_user_service.controller;

import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_user_service.client.dto.internal.request.validate.SsafyPaymentPasswordValidateRequestDto;
import com.waterdragon.wannaeat_be_user_service.client.dto.internal.response.detail.UserDetailFcmInternalResponseDto;
import com.waterdragon.wannaeat_be_user_service.domain.User;
import com.waterdragon.wannaeat_be_user_service.domain.UserToken;
import com.waterdragon.wannaeat_be_user_service.dto.external.response.ResponseDto;
import com.waterdragon.wannaeat_be_user_service.dto.internal.request.list.UserListGenderAndAgeStatisticInternalRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.internal.response.detail.UserDetailIdNameInternalResponseDto;
import com.waterdragon.wannaeat_be_user_service.dto.internal.response.detail.UserDetailRoleInternalResponseDto;
import com.waterdragon.wannaeat_be_user_service.dto.internal.response.list.UserListGenderAndAgeStatisticInternalResponseDto;
import com.waterdragon.wannaeat_be_user_service.repository.UserRepository;
import com.waterdragon.wannaeat_be_user_service.repository.UserTokenRepository;
import com.waterdragon.wannaeat_be_user_service.service.UserService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RestController
@RequiredArgsConstructor
@RequestMapping("/internal")
public class UserInternalController {

	private final UserService userService;
	private final UserRepository userRepository;
	private final UserTokenRepository userTokenRepository;
	private final PasswordEncoder passwordEncoder;

	/**
	 * 사용자 권한 조회 API
	 * @param userId 사용자 id
	 * @return 권한 정보
	 */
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

	/**
	 * 사용자 아이디 유효성 검증 API
	 * @param userId 사용자 id
	 * @return 검증 결과
	 */
	@GetMapping("/users/{userId}/validate")
	public boolean validateUser(@PathVariable Long userId) {
		Optional<User> user = userRepository.findByUserId(userId);
		return user.isPresent();

	}

	/**
	 * 사용자 닉네임 조회 API
	 * @param userId 사용자 id
	 * @return 닉네임 정보
	 */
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

	/**
	 * 사용자 FcmToken 조회 API
	 * @param userId 사용자 id
	 * @return FcmToken 정보
	 */
	@GetMapping("/users/{userId}/fcm")
	public ResponseEntity<ResponseDto<UserDetailFcmInternalResponseDto>> getUserFcmByUserId(
		@PathVariable Long userId) {

		Optional<UserToken> userToken = userTokenRepository.findById(userId);

		String fcmToken = null;
		if (userToken.isPresent()) {
			fcmToken = userToken.get().getFcmToken();
		}
		UserDetailFcmInternalResponseDto userDetailFcmInternalResponseDto = UserDetailFcmInternalResponseDto.builder()
			.userId(userId)
			.fcmToken(fcmToken)
			.build();

		ResponseDto<UserDetailFcmInternalResponseDto> responseDto = ResponseDto.<UserDetailFcmInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("유저 FCM 토큰 정보")
			.data(userDetailFcmInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	@PostMapping("/users/validate-payment-password")
	boolean validatePaymentPassword(
		@Valid @RequestBody SsafyPaymentPasswordValidateRequestDto ssafyPaymentPasswordValidateRequestDto) {

		User user = userRepository.findByUserId(ssafyPaymentPasswordValidateRequestDto.getUserId())
			.orElse(null);
		if (user == null)
			return false;
		if (!passwordEncoder.matches(ssafyPaymentPasswordValidateRequestDto.getUserPassword(),
			user.getPaymentPassword())) {
			return false;
		}

		return true;
	}

	/**
	 * 예약 고객 성별, 연령대 통계 정보 조회 API
	 * @param userListGenderAndAgeStatisticInternalRequestDto 예약 고객 아이디 목록 정보
	 * @return 예약 고객 성별, 연령대 통계 정보
	 */
	@PostMapping("/users/statistics/info")
	ResponseEntity<ResponseDto<UserListGenderAndAgeStatisticInternalResponseDto>> getUserGenderAndAgesByUserIds(
		@RequestBody UserListGenderAndAgeStatisticInternalRequestDto userListGenderAndAgeStatisticInternalRequestDto) {

		UserListGenderAndAgeStatisticInternalResponseDto userListGenderAndAgeStatisticInternalResponseDto = userService.getListGenderAndAgeStatistic(
			userListGenderAndAgeStatisticInternalRequestDto.getUserIds());

		ResponseDto<UserListGenderAndAgeStatisticInternalResponseDto> responseDto = ResponseDto.<UserListGenderAndAgeStatisticInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("예약 고객 성별, 연령대 통계 정보")
			.data(userListGenderAndAgeStatisticInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

}
