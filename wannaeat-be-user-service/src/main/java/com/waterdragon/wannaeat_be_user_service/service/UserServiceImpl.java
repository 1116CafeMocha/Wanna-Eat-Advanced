package com.waterdragon.wannaeat_be_user_service.service;

import java.time.Duration;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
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
import com.waterdragon.wannaeat_be_user_service.domain.enums.Gender;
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
import com.waterdragon.wannaeat_be_user_service.dto.internal.response.list.UserListGenderAndAgeStatisticInternalResponseDto;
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
			.phone(encryptUtil.decryptData(user.getPhone()))
			.role(user.getRole())
			.socialType(user.getSocialType())
			.gender(user.getGender().getKey())
			.birthYear(user.getBirthYear())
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

	/**
	 * SMS 인증코드 전송을 요청하는 메소드
	 *
	 * @param phoneCodeSendRequestDto 인증코드 요청 정보
	 */
	@Override
	@Transactional
	public void sendPhoneAuthenticationCode(PhoneCodeSendRequestDto phoneCodeSendRequestDto) {

		// 인증코드를 전송할 휴대폰 번호
		String toSendPhone = phoneCodeSendRequestDto.getPhone();

		// 100000에서 999999 사이의 난수 값 certificationNumber 생성
		int code = (int)(Math.random() * (90000)) + 100000;
		String certificationNumber = String.valueOf(code);

		String phone = encryptUtil.encryptData(toSendPhone);
		SocialType socialType = phoneCodeSendRequestDto.getSocialType();

		// 해당 번호로 가입된 계정 조회 (소셜이 다르다면 같은 번호로도 이용 가능)
		userRepository.findByPhoneAndSocialTypeAndDeletedFalse(phone, socialType)
			.ifPresent((user) -> {
				throw new PhoneDuplicateException(
					"해당 번호 " + toSendPhone + "로 가입된 " + socialType.toString() + " 계정이 존재합니다.");
			});

		// 전송 메시지 및 경로 설정
		Message message = new Message();
		message.setFrom(smsSenderNumber);
		message.setTo(toSendPhone);
		message.setText("[머물래] 본인 확인 인증번호는 [" + certificationNumber + "]입니다.\n5분 이내에 인증을 완료해주세요.");

		SingleMessageSentResponse m = messageService.sendOne(new SingleMessageSendingRequest(message));
		if (m.getStatusCode().charAt(0) != '2') {
			throw new PhoneCodeNotSentException("인증번호가 전송되지 않았습니다.");
		}
		// SMS 인증 요청 시 인증 번호 Redis에 저장 ( key = phone + socialType / value = AuthCode )
		redisService.setValues(phone + phoneCodeSendRequestDto.getSocialType().toString(), certificationNumber,
			Duration.ofMillis(authCodeExpirationMillis));
	}

	/**
	 * SMS 인증코드 검증 메소드
	 *
	 * @param phoneCodeVerifyRequestDto 입력받은 인증코드 정보
	 * @return boolean 인증 성공시 true 반환
	 */
	@Override
	@Transactional
	public void verifyPhoneAuthenticationCode(PhoneCodeVerifyRequestDto phoneCodeVerifyRequestDto) {
		String phone = encryptUtil.encryptData(phoneCodeVerifyRequestDto.getPhone());
		String key = phone + phoneCodeVerifyRequestDto.getSocialType().toString();

		// Redis에서 인증 코드 조회
		String redisAuthCode = (String)redisService.getValue(key);

		// 인증 코드가 없거나 만료된 경우
		if (redisAuthCode == null) {
			throw new InvalidPhoneCodeException("인증코드가 만료되었거나 존재하지 않습니다.");
		}

		// 인증 코드 불일치
		if (!redisAuthCode.equals(phoneCodeVerifyRequestDto.getCode())) {
			throw new InvalidPhoneCodeException("인증코드가 일치하지 않습니다.");
		}

		// 인증에 성공한 경우 인증 코드를 Redis에서 삭제
		redisService.deleteValue(key);
	}

	/**
	 * FcmToken 갱신 메소드
	 *
	 * @param fcmTokenEditRequestDto FcmToken 정보
	 */
	@Override
	@Transactional
	public void editFcmToken(Long userId, FcmTokenEditRequestDto fcmTokenEditRequestDto) {
		User user = userRepository.findByUserId(userId)
			.orElseThrow(() -> new UserNotFoundException("해당 id의 유저가 존재하지 않음. userId : " + userId));
		UserToken userToken = user.getUserToken();

		// fcm 토큰 갱신
		String fcmToken = fcmTokenEditRequestDto.getFcmToken();
		userToken.editFcmToken(fcmToken);
		userTokenRepository.save(userToken);

	}

	/**
	 * userId로 해당 유저의 권한을 받아오는 메서드
	 * @param userId 사용자 id
	 * @return response userId, Role 정보를 담은 응답 객체
	 */
	@Override
	public UserDetailRoleInternalResponseDto getRoleByUserId(Long userId) {
		Optional<User> user = userRepository.findByUserId(userId);
		return user.map(value -> UserDetailRoleInternalResponseDto.builder()
			.userId(value.getUserId())
			.role(value.getRole())
			.build()).orElseThrow(() -> new UserNotFoundException("존재하지 않는 사용자"));
	}

	@Override
	public UserListGenderAndAgeStatisticInternalResponseDto getListGenderAndAgeStatistic(Map<Long, Integer> userIds) {
		List<Long> userIdList = new ArrayList<>(userIds.keySet());
		List<User> users = userRepository.findByUserIdIn(userIdList);

		int maleCount = 0;
		int femaleCount = 0;

		Map<Integer, Integer> ageStatistics = new HashMap<>();

		for (User user : users) {
			Integer count = userIds.get(user.getUserId()); // 해당 User ID의 예약 개수 가져오기
			if (count == null)
				count = 0; // null 방지 처리

			// 성별 통계
			if (user.getGender() == Gender.MALE) {
				maleCount += count;
			} else {
				femaleCount += count;
			}

			int birthYear = user.getBirthYear();
			ageStatistics.put(birthYear, ageStatistics.getOrDefault(birthYear, 0) + count);

		}

		Map<String, Integer> genderStatics = new LinkedHashMap<>();
		genderStatics.put(Gender.MALE.getKey(), maleCount);
		genderStatics.put(Gender.FEMALE.getKey(), femaleCount);

		return UserListGenderAndAgeStatisticInternalResponseDto.builder()
			.genderStatistics(genderStatics)
			.ageStatistics(ageStatistics)
			.build();

	}
}
