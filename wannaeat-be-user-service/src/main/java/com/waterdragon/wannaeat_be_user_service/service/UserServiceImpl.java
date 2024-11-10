package com.waterdragon.wannaeat_be_user_service.service;

import java.time.Duration;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import net.nurigo.sdk.message.model.Message;
import net.nurigo.sdk.message.request.SingleMessageSendingRequest;
import net.nurigo.sdk.message.response.SingleMessageSentResponse;
import net.nurigo.sdk.message.service.DefaultMessageService;

import com.waterdragon.wannaeat_be_user_service.auth.jwt.service.JwtService;
import com.waterdragon.wannaeat_be_user_service.domain.User;
import com.waterdragon.wannaeat_be_user_service.domain.UserToken;
import com.waterdragon.wannaeat_be_user_service.domain.enums.Role;
import com.waterdragon.wannaeat_be_user_service.domain.enums.SocialType;
import com.waterdragon.wannaeat_be_user_service.dto.external.request.FcmTokenEditRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.external.request.PhoneCodeSendRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.external.request.PhoneCodeVerifyRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.external.request.UserNicknameEditRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.external.request.UserPaymentPasswordEditRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.external.request.UserSignupRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.external.response.UserDetailResponseDto;
import com.waterdragon.wannaeat_be_user_service.dto.internal.response.detail.UserDetailRoleInternalResponseDto;
import com.waterdragon.wannaeat_be_user_service.exception.error.InvalidPhoneCodeException;
import com.waterdragon.wannaeat_be_user_service.exception.error.InvalidSignUpRoleException;
import com.waterdragon.wannaeat_be_user_service.exception.error.NicknameDuplicateException;
import com.waterdragon.wannaeat_be_user_service.exception.error.PhoneCodeNotSentException;
import com.waterdragon.wannaeat_be_user_service.exception.error.PhoneDuplicateException;
import com.waterdragon.wannaeat_be_user_service.exception.error.UserDuplicateException;
import com.waterdragon.wannaeat_be_user_service.exception.error.UserNotFoundException;
import com.waterdragon.wannaeat_be_user_service.redis.RedisService;
import com.waterdragon.wannaeat_be_user_service.repository.UserRepository;
import com.waterdragon.wannaeat_be_user_service.repository.UserTokenRepository;
import com.waterdragon.wannaeat_be_user_service.util.EncryptUtil;

import jakarta.servlet.http.HttpServletResponse;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

	@Value("${coolsms.senderNumber}")
	private String smsSenderNumber;

	@Value("${spring.phone-authcode-expiration-millis}")
	private int authCodeExpirationMillis;

	private final JwtService jwtService;
	private final DefaultMessageService messageService;
	private final RedisService redisService;

	private final PasswordEncoder passwordEncoder;
	private final EncryptUtil encryptUtil;

	private final UserRepository userRepository;
	private final UserTokenRepository userTokenRepository;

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
	@Transactional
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

	/**
	 * 추가정보를 받아 회원가입을 처리하는 메소드
	 *
	 * @param userSignupRequestDto 회원 추가 정보
	 */
	@Override
	@Transactional
	public void signup(Long userId, UserSignupRequestDto userSignupRequestDto) {
		checkNicknameDuplicate(userSignupRequestDto.getNickname());

		User user = userRepository.findByUserId(userId)
			.orElseThrow(() -> new UserNotFoundException("해당 id의 유저가 존재하지 않음. userId : " + userId));

		if (user.getRole() != Role.GUEST) {
			throw new UserDuplicateException("이미 가입된 계정입니다. 다시 로그인 해 주세요.");
		}

		if (userSignupRequestDto.getRole() == Role.GUEST) {
			throw new InvalidSignUpRoleException("회원가입 시 권한은 사업자 또는 손님이여야합니다.");
		}

		userSignupRequestDto.setPhone(encryptUtil.encryptData(userSignupRequestDto.getPhone()));
		user.editUser(userSignupRequestDto);
		userRepository.save(user);
	}

	/**
	 * 닉네임 중복검사 메소드
	 *
	 * @param nickname 닉네임
	 */
	@Override
	public void checkNicknameDuplicate(String nickname) {
		if (userRepository.findByNickname(nickname).isPresent()) {
			throw new NicknameDuplicateException("해당 닉네임으로 가입된 계정이 존재합니다. 닉네임 : " + nickname);
		}
	}

	/**
	 * 유저 닉네임 변경 메소드
	 *
	 * @param userNicknameEditRequestDto 변경할 유저 정보
	 */
	@Override
	@Transactional
	public void editUserNickname(Long userId, UserNicknameEditRequestDto userNicknameEditRequestDto) {
		checkNicknameDuplicate(userNicknameEditRequestDto.getNickname());

		User user = userRepository.findByUserId(userId)
			.orElseThrow(() -> new UserNotFoundException("해당 id의 유저가 존재하지 않음. userId : " + userId));
		user.editNickname(userNicknameEditRequestDto);
		userRepository.save(user);
	}

	/**
	 * 로그인 유저 결제 비밀번호를 변경하는 메소드
	 *
	 * @param userPaymentPasswordEditRequestDto 변경할 결제 비밀번호 정보
	 */
	@Override
	@Transactional
	public void editUserPaymentPassword(Long userId,
		UserPaymentPasswordEditRequestDto userPaymentPasswordEditRequestDto) {
		User user = userRepository.findByUserId(userId)
			.orElseThrow(() -> new UserNotFoundException("해당 id의 유저가 존재하지 않음. userId : " + userId));

		// Bcrypt를 사용하여 비밀번호 해싱
		String encodedPassword = passwordEncoder.encode(userPaymentPasswordEditRequestDto.getPaymentPassword());
		userPaymentPasswordEditRequestDto.setPaymentPassword(encodedPassword);

		user.editPaymentPassword(userPaymentPasswordEditRequestDto);
		userRepository.save(user);
	}




}
