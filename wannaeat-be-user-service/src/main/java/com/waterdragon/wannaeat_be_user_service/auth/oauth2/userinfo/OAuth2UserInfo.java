package com.waterdragon.wannaeat_be_user_service.auth.oauth2.userinfo;

import java.util.Map;

public abstract class OAuth2UserInfo {

	protected Map<String, Object> attributes;

	public OAuth2UserInfo(Map<String, Object> attributes) {
		this.attributes = attributes;
	}

	public abstract String getId(); //소셜 로그인 종류 식별 값 : 구글 - "sub", 카카오 - "id"

	public abstract String getEmail();
}
