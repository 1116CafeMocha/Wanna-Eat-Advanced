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

	@Value("${webRedirectURL}")
	private String WEB_REDIRECT_URL;

	@Value("${appRedirectURL}")
	private String APP_REDIRECT_URL;

	@Override
	public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response,
		Authentication authentication) throws IOException, ServletException {

		CustomOAuth2User oAuth2User = (CustomOAuth2User)authentication.getPrincipal();

		// CustomOAuth2AuthorizationRequestResolver에서 추가된 state 파라미터를 통해 웹 또는 앱 구분
		String state = request.getParameter("state");  // state 값에서 source를 가져옴
		boolean isWebRequest = "web".equals(state);    // state 값이 "web"이라면 웹 요청으로 간주
		log.info("isWebRequest: {}", isWebRequest);

		handleLoginSuccess(response, oAuth2User, isWebRequest);
	}

	/**
	 * 로그인 성공 처리 (refresh 쿠키로 재발급 및 redirect)
	 *
	 * @param response
	 * @param oAuth2User
	 * @throws IOException
	 */
	private void handleLoginSuccess(HttpServletResponse response, CustomOAuth2User oAuth2User,
		boolean isWebRequest) throws IOException {

		// refreshToken 재발급 및 저장
		String refreshToken = jwtService.reIssueAndUpdateRefreshToken(oAuth2User.getEmail(),
			oAuth2User.getSocialType());

		// refreshToken 쿠키 설정
		jwtService.sendAccessAndRefreshToken(response, null, refreshToken);

		// 앱, 웹 환경에 따른 redirect 설정
		String redirectUrl = isWebRequest
			? UriComponentsBuilder.fromUriString(WEB_REDIRECT_URL)
			.queryParam("redirectedFromSocialLogin", true)
			.build()
			.toUriString()
			: UriComponentsBuilder.fromUriString(APP_REDIRECT_URL)
			.queryParam("redirectedFromSocialLogin", true)
			.build()
			.toUriString();

		response.sendRedirect(redirectUrl);
	}

}
