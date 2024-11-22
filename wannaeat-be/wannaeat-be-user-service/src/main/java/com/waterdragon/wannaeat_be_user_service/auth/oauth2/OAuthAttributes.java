package com.waterdragon.wannaeat_be_user_service.auth.oauth2;

import java.util.Map;

import com.waterdragon.wannaeat_be_user_service.auth.oauth2.userinfo.GoogleOAuth2UserInfo;
import com.waterdragon.wannaeat_be_user_service.auth.oauth2.userinfo.KakaoOAuth2UserInfo;
import com.waterdragon.wannaeat_be_user_service.auth.oauth2.userinfo.OAuth2UserInfo;
import com.waterdragon.wannaeat_be_user_service.domain.User;
import com.waterdragon.wannaeat_be_user_service.domain.enums.Role;
import com.waterdragon.wannaeat_be_user_service.domain.enums.SocialType;

import lombok.Builder;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@Builder
@RequiredArgsConstructor
public class OAuthAttributes {

	// OAuth2 로그인 진행 시 키가 되는 필드 값, PK와 같은 의미
	private final String nameAttributeKey;
	// 소셜 타입별 로그인 유저 정보(닉네임, 이메일, 프로필 사진 등등)
	private final OAuth2UserInfo oAuth2UserInfo;

	// 각 SocialType에 맞게 해당 OAuthAttributes 객체 생성 static 메서드
	public static OAuthAttributes of(SocialType socialType, String userNameAttributeName,
		Map<String, Object> attributes) {

		if (socialType == SocialType.KAKAO) {
			return ofKakao(userNameAttributeName, attributes);
		}

		return ofGoogle(userNameAttributeName, attributes);
	}

	private static OAuthAttributes ofKakao(String userNameAttributeName, Map<String, Object> attributes) {
		return OAuthAttributes.builder()
			.nameAttributeKey(userNameAttributeName)
			.oAuth2UserInfo(new KakaoOAuth2UserInfo(attributes))
			.build();
	}

	public static OAuthAttributes ofGoogle(String userNameAttributeName, Map<String, Object> attributes) {
		return OAuthAttributes.builder()
			.nameAttributeKey(userNameAttributeName)
			.oAuth2UserInfo(new GoogleOAuth2UserInfo(attributes))
			.build();
	}

	/**
	 * 신규 회원가입 후 OAuthAttributes 객체 -> User 객체 엔티티 변환 메서드
	 *
	 * @param socialType
	 * @param oauth2UserInfo
	 * @return
	 */
	public User toNewUserEntity(SocialType socialType, OAuth2UserInfo oauth2UserInfo) {
		return User.builder()
			.socialType(socialType)
			.email(oauth2UserInfo.getEmail())
			.role(Role.GUEST)
			.build();
	}
}
