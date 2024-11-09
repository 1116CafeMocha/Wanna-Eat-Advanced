package com.waterdragon.wannaeat_be_user_service.auth.oauth2.handler;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.web.util.UriComponentsBuilder;

import com.waterdragon.wannaeat_be_user_service.auth.jwt.service.JwtService;
import com.waterdragon.wannaeat_be_user_service.auth.oauth2.CustomOAuth2User;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Component
@RequiredArgsConstructor
public class OAuth2LoginSuccessHandler implements AuthenticationSuccessHandler {

	private final JwtService jwtService;

	@Value("${redirectURL}")
	private String REDIRECT_URL;

	@Override
	public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response,
		Authentication authentication) throws IOException, ServletException {

		CustomOAuth2User oAuth2User = (CustomOAuth2User)authentication.getPrincipal();
		handleLoginSuccess(response, oAuth2User);
	}

	/**
	 * 로그인 성공 처리 (refresh 쿠키로 재발급 및 redirect)
	 *
	 * @param response
	 * @param oAuth2User
	 * @throws IOException
	 */
	private void handleLoginSuccess(HttpServletResponse response, CustomOAuth2User oAuth2User) throws IOException {

		// refreshToken 재발급 및 저장
		String refreshToken = jwtService.reIssueAndUpdateRefreshToken(oAuth2User.getEmail(),
			oAuth2User.getSocialType());

		// refreshToken 쿠키 설정
		jwtService.sendAccessAndRefreshToken(response, null, refreshToken);

		// redirect
		String redirectUrl = UriComponentsBuilder.fromUriString(REDIRECT_URL)
			.queryParam("redirectedFromSocialLogin", true)
			.build()
			.toUriString();
		response.sendRedirect(redirectUrl);
	}

}
