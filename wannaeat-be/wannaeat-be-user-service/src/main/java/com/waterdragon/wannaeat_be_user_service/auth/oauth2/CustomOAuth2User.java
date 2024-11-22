package com.waterdragon.wannaeat_be_user_service.auth.oauth2;

import java.util.Collection;
import java.util.Map;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.core.user.DefaultOAuth2User;

import com.waterdragon.wannaeat_be_user_service.domain.enums.Role;
import com.waterdragon.wannaeat_be_user_service.domain.enums.SocialType;

import lombok.Getter;
import lombok.ToString;

/**
 * DefaultOAuth2User를 상속하고, email과 socialType, role, restaurantId 필드를 추가로 가진다.
 */
@Getter
@ToString
public class CustomOAuth2User extends DefaultOAuth2User {

	private String email;
	private SocialType socialType;
	private Role role;
	private Long restaurantId;
	private String restaurantName;

	public CustomOAuth2User(Collection<? extends GrantedAuthority> authorities,
		Map<String, Object> attributes, String nameAttributeKey,
		String email, SocialType socialType, Role role, Long restaurantId, String restaurantName) {

		super(authorities, attributes, nameAttributeKey);
		this.email = email;
		this.socialType = socialType;
		this.role = role;
		this.restaurantId = restaurantId;
		this.restaurantName = restaurantName;
	}
}
