package com.waterdragon.wannaeat_be_user_service.auth.oauth2.service;

import java.util.Collections;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.client.userinfo.DefaultOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserService;
import org.springframework.security.oauth2.core.OAuth2AuthenticationException;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.stereotype.Service;

import com.waterdragon.wannaeat_be_user_service.auth.oauth2.CustomOAuth2User;
import com.waterdragon.wannaeat_be_user_service.auth.oauth2.OAuthAttributes;
import com.waterdragon.wannaeat_be_user_service.client.RestaurantServiceClient;
import com.waterdragon.wannaeat_be_user_service.domain.User;
import com.waterdragon.wannaeat_be_user_service.domain.UserToken;
import com.waterdragon.wannaeat_be_user_service.domain.enums.SocialType;
import com.waterdragon.wannaeat_be_user_service.dto.external.response.ResponseDto;
import com.waterdragon.wannaeat_be_user_service.dto.internal.response.detail.RestaurantDetailIdNameInternalResponseDto;
import com.waterdragon.wannaeat_be_user_service.repository.UserRepository;
import com.waterdragon.wannaeat_be_user_service.repository.UserTokenRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class CustomOAuth2UserService implements OAuth2UserService<OAuth2UserRequest, OAuth2User> {

	private static final String KAKAO = "kakao";

	private final RestaurantServiceClient restaurantServiceClient;

	private final UserRepository userRepository;
	private final UserTokenRepository userTokenRepository;

	@Override
	public OAuth2User loadUser(OAuth2UserRequest userRequest) throws OAuth2AuthenticationException {

		// DefaultOAuth2UserService 객체를 생성 후,
		OAuth2UserService<OAuth2UserRequest, OAuth2User> delegate = new DefaultOAuth2UserService();
		// loadUser로 인증 서버 소셜 로그인 API 호출. oAuth2User는 인증 서버에서 가져온 유저 정보를 담고 있는 객체
		OAuth2User oAuth2User = delegate.loadUser(userRequest);

		// socialType 추출
		String registrationId = userRequest.getClientRegistration().getRegistrationId();
		SocialType socialType = getSocialType(registrationId);

		// attributes 추출 (소셜 로그인에서 API가 제공하는 userInfo의 Json 값(유저 정보들))
		Map<String, Object> attributes = oAuth2User.getAttributes();

		// userNameAttributeName 추출 (OAuth2 로그인 시 키(PK)가 되는 값)
		String userNameAttributeName = userRequest
			.getClientRegistration()
			.getProviderDetails()
			.getUserInfoEndpoint()
			.getUserNameAttributeName();

		// 추출한 socialType, attributes, userNameAttributes를 통해 OAuthAttributes 객체 생성
		OAuthAttributes oAuthAttributes = OAuthAttributes.of(socialType, userNameAttributeName, attributes);

		// getUser() 메소드로 User 객체 생성 후 반환
		User user = findOrCreateUser(oAuthAttributes, socialType);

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

		// DefaultOAuth2User를 구현한 CustomOAuth2User 객체를 생성해서 반환
		CustomOAuth2User customOAuth2User = new CustomOAuth2User(
			Collections.singleton(new SimpleGrantedAuthority(user.getRole().toString())),
			attributes,
			oAuthAttributes.getNameAttributeKey(),
			oAuthAttributes.getOAuth2UserInfo().getEmail(),
			socialType,
			user.getRole(),
			restaurantId,
			restaurantName
		);

		return customOAuth2User;

	}

	/**
	 * 소셜 로그인 정보를 기반으로 회원을 찾고, 회원이 없다면 회원가입 후 return 하는 메서드
	 *
	 * @param attributes
	 * @param socialType
	 * @return
	 */
	private User findOrCreateUser(OAuthAttributes attributes, SocialType socialType) {
		User foundUser = userRepository.findByEmailAndSocialType(attributes.getOAuth2UserInfo().getEmail(), socialType)
			.orElse(null);

		if (foundUser == null) {
			return createAndSaveUser(attributes, socialType);
		}

		return foundUser;
	}

	/**
	 * OAuthAttributes의 toEntity() 메소드를 통해 빌더로 User 객체 생성 후 반환
	 * 생성된 User 객체를 DB에 저장 : socialType, email, role(GUEST) 값만 있는 상태
	 */
	private User createAndSaveUser(OAuthAttributes oAuthAttributes, SocialType socialType) {
		User createdUser = oAuthAttributes.toNewUserEntity(socialType, oAuthAttributes.getOAuth2UserInfo());
		User user = userRepository.save(createdUser);
		userTokenRepository.save(UserToken.builder()
			.userId(user.getUserId())
			.build());

		return user;
	}

	/**
	 * registrationId(String) -> SocialType 메서드
	 *
	 * @param registrationId
	 * @return
	 */
	private SocialType getSocialType(String registrationId) {
		if (KAKAO.equals(registrationId)) {
			return SocialType.KAKAO;
		}
		return SocialType.GOOGLE;
	}
}
