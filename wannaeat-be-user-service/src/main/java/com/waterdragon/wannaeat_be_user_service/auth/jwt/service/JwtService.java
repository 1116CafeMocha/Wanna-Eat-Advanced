package com.waterdragon.wannaeat_be_user_service.auth.jwt.service;

import java.util.Arrays;
import java.util.Date;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.waterdragon.wannaeat_be_user_service.client.RestaurantServiceClient;
import com.waterdragon.wannaeat_be_user_service.domain.User;
import com.waterdragon.wannaeat_be_user_service.domain.UserToken;
import com.waterdragon.wannaeat_be_user_service.domain.enums.Role;
import com.waterdragon.wannaeat_be_user_service.domain.enums.SocialType;
import com.waterdragon.wannaeat_be_user_service.dto.external.response.ResponseDto;
import com.waterdragon.wannaeat_be_user_service.dto.internal.response.detail.RestaurantDetailIdNameInternalResponseDto;
import com.waterdragon.wannaeat_be_user_service.exception.error.UserNotFoundException;
import com.waterdragon.wannaeat_be_user_service.repository.UserRepository;
import com.waterdragon.wannaeat_be_user_service.repository.UserTokenRepository;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class JwtService {

	private final UserRepository userRepository;
	private final UserTokenRepository userTokenRepository;
	@Value("${jwt.secretKey}")
	private String secretKey;

	@Value("${jwt.access.expiration}")
	private Long accessTokenExpirationPeriod;

	@Value("${jwt.refresh.expiration}")
	private Long refreshTokenExpirationPeriod;

	@Value("${jwt.access.header}")
	private String accessHeader;

	@Value("${jwt.refresh.header}")
	private String refreshHeader;

	// BEARER
	private static final String BEARER = "Bearer ";

	// SUBJECT
	private static final String ACCESS_TOKEN_SUBJECT = "AccessToken";
	private static final String REFRESH_TOKEN_SUBJECT = "RefreshToken";

	// CLAIM
	private static final String USER_ID_CLAIM = "userId";
	private static final String USER_NICKNAME_CLAIM = "userNickname";
	private static final String EMAIL_CLAIM = "email";
	private static final String SOCIAL_TYPE_CLAIM = "socialType";
	private static final String ROLE_CLAIM = "role";
	private static final String RESTAURANT_ID_CLAIM = "restaurantId";
	private static final String RESTAURANT_NAME_CLAIM = "restaurantName";

	// Service
	private final RestaurantServiceClient restaurantServiceClient;

	/**
	 * accessToken 재발급 메서드 (Main Page 이동을 위한 해당 유저의 restaurantId 검증)
	 *
	 * @param userToken
	 * @return
	 */
	public String reIssueAccessToken(UserToken userToken) {
		// userToken 해당 User 객체
		User user = userToken.getUser();

		// restaurantId 정보가 있다면 feign 통신으로 불러오기
		ResponseEntity<ResponseDto<RestaurantDetailIdNameInternalResponseDto>> responseEntity =
			restaurantServiceClient.getDetailRestaurantIdNameByUserId(user.getUserId());
		Long restaurantId = null;
		String restaurantName = null;
		if (responseEntity.getStatusCode().value() == 200 && responseEntity.getBody() != null) {
			ResponseDto<RestaurantDetailIdNameInternalResponseDto> responseDto = responseEntity.getBody();
			if (responseDto.getData() != null) {
				restaurantId = responseDto.getData().getRestaurantId();
				restaurantName = responseDto.getData().getRestaurantName();
			}
		}

		return createAccessToken(
			user.getUserId(),
			user.getNickname(),
			user.getEmail(),
			user.getSocialType(),
			user.getRole(),
			restaurantId,
			restaurantName
		);
	}

	/**
	 * accessToken 생성 메서드
	 *
	 * @param userId
	 * @param email
	 * @param socialType
	 * @param role
	 * @param restaurantId
	 * @return
	 */
	public String createAccessToken(Long userId, String userNickname, String email, SocialType socialType, Role role,
		Long restaurantId, String restaurantName) {
		Date now = new Date();
		return JWT.create()
			.withSubject(ACCESS_TOKEN_SUBJECT)
			.withExpiresAt(new Date(now.getTime() + accessTokenExpirationPeriod))

			// accessToken 클레임 : userId, userNickname, email, socialType, role, restaurantId, restaurantName 7개
			.withClaim(USER_ID_CLAIM, userId)
			.withClaim(USER_NICKNAME_CLAIM, userNickname)
			.withClaim(EMAIL_CLAIM, email)
			.withClaim(SOCIAL_TYPE_CLAIM, socialType.name())
			.withClaim(ROLE_CLAIM, role.toString())
			.withClaim(RESTAURANT_ID_CLAIM, restaurantId)
			.withClaim(RESTAURANT_NAME_CLAIM, restaurantName)
			.sign(Algorithm.HMAC512(secretKey));
	}

	/**
	 * reissue 요청시 refreshToken 재발급 및 DB 갱신 메서드
	 *
	 * @param userToken
	 * @return
	 */
	public String reIssueAndUpdateRefreshToken(UserToken userToken) {
		String reIssuedRefreshToken = createRefreshToken();
		userToken.editRefreshToken(reIssuedRefreshToken);
		userTokenRepository.saveAndFlush(userToken);

		return reIssuedRefreshToken;
	}

	/**
	 * oauth2 로그인 요청시 refreshToken 재발급 및 DB 갱신 메서드
	 *
	 * @param email
	 * @param socialType
	 */
	public String reIssueAndUpdateRefreshToken(String email, SocialType socialType) {
		String reIssuedRefreshToken = createRefreshToken();
		userRepository.findByEmailAndSocialType(email, socialType)
			.ifPresentOrElse(
				user -> {
					UserToken userToken = user.getUserToken();
					userToken.editRefreshToken(reIssuedRefreshToken);
					userTokenRepository.saveAndFlush(userToken);
				},
				() -> {
					throw new UserNotFoundException("refreshToken 업데이트 중, 해당 email : " + email + ", "
						+ "socialType : " + socialType + "의 유저가 존재하지 않습니다.");
				}
			);

		return reIssuedRefreshToken;
	}

	/**
	 * refreshToken 생성 메서드
	 *
	 * @return
	 */
	public String createRefreshToken() {
		Date now = new Date();
		return JWT.create()
			.withSubject(REFRESH_TOKEN_SUBJECT)
			.withExpiresAt(new Date(now.getTime() + refreshTokenExpirationPeriod))
			.sign(Algorithm.HMAC512(secretKey));
	}

	/**
	 * accessToken, refreshToken 전송 메서드
	 *
	 * @param response
	 * @param accessToken
	 * @param refreshToken
	 */
	public void sendAccessAndRefreshToken(HttpServletResponse response, String accessToken, String refreshToken) {
		response.setStatus(HttpServletResponse.SC_OK);

		// accessToken 헤더에 설정
		response.setHeader(accessHeader, accessToken);

		// refreshToken 쿠키에 설정
		Cookie refreshTokenCookie = new Cookie(refreshHeader, refreshToken);
		refreshTokenCookie.setPath("/");
		refreshTokenCookie.setHttpOnly(true); // XSS 공격 대비 (JavaScript에서 접근 불가)
		refreshTokenCookie.setSecure(true); // HTTPS 환경에서만 전송 가능하도록 설정
		long maxAgeInSeconds = refreshTokenExpirationPeriod / 1000; // 쿠키 만료 시간을 밀리초 -> 초 단위로 변환
		refreshTokenCookie.setMaxAge((int) maxAgeInSeconds); // 쿠키 만료 시간 설정
		response.addCookie(refreshTokenCookie);

		// SameSite=None 추가
		response.addHeader("Set-Cookie", String.format("%s=%s; Path=%s; Max-Age=%d; HttpOnly; Secure; SameSite=None",
			refreshHeader, refreshToken, "/", maxAgeInSeconds));
	}

	/**
	 * Cookie refreshToken 추출 메서드
	 *
	 * @param request
	 * @return
	 */
	/**
	 * Cookie refreshToken 추출 메서드
	 *
	 * @param request
	 * @return
	 */
	public Optional<String> extractRefreshTokenFromCookies(HttpServletRequest request) {
		Cookie[] cookies = request.getCookies();

		// 쿠키 정보 로그 출력
		if (cookies != null) {
			Arrays.stream(cookies).forEach(cookie ->
				log.info("Cookie Name: {}, Cookie Value: {}", cookie.getName(), cookie.getValue())
			);
		} else {
			log.info("No cookies present in the request");
		}

		return Optional.ofNullable(cookies)
			.stream()
			.flatMap(Arrays::stream)
			.filter(cookie -> refreshHeader.equals(cookie.getName()))
			.map(Cookie::getValue)
			.map(refreshToken -> refreshToken.replace(BEARER, ""))
			.findFirst();
	}

	/**
	 * JWT 토큰 유효성 검증 메서드
	 *
	 * @param token
	 * @return
	 */
	public boolean isTokenValid(String token) {
		try {
			JWT.require(Algorithm.HMAC512(secretKey)).build().verify(token);
			return true;
		} catch (Exception e) {
			log.error("유효하지 않은 토큰입니다. {}", e.getMessage());
			return false;
		}
	}

	/**
	 * 헤더 accessToken 삭제 메서드
	 *
	 * @param response
	 */
	public void removeAccessToken(HttpServletResponse response) {
		if (response.containsHeader(accessHeader)) {
			response.setHeader(accessHeader, null);
		}
	}

	/**
	 * 쿠키 refreshToken 삭제 메서드
	 *
	 * @param response
	 */
	public void removeRefreshTokenCookie(HttpServletResponse response) {
		Cookie refreshTokenCookie = new Cookie(refreshHeader, null);
		refreshTokenCookie.setHttpOnly(true);
		refreshTokenCookie.setSecure(true); // HTTPS 환경에서만 전송
		refreshTokenCookie.setPath("/");
		refreshTokenCookie.setMaxAge(0); // 쿠키 만료 시간 0으로 설정하여 삭제

		response.addCookie(refreshTokenCookie);
	}

}
