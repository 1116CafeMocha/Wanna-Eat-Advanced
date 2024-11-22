package com.waterdragon.wannaeat_be_user_service.auth.oauth2.userinfo;

import java.util.Map;
import java.util.Optional;

public class KakaoOAuth2UserInfo extends OAuth2UserInfo {

	public KakaoOAuth2UserInfo(Map<String, Object> attributes) {
		super(attributes);
	}

	@Override
	public String getId() {
		return String.valueOf(attributes.get("id"));
	}

	@Override
	public String getEmail() {
		return Optional.ofNullable((Map<String, Object>)attributes.get("kakao_account"))
			.map(account -> (String)account.get("email"))
			.orElse(null);
	}
}
