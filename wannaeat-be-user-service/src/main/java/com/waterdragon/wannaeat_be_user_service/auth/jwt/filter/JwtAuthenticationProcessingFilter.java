package com.waterdragon.wannaeat_be_user_service.auth.jwt.filter;

import java.io.IOException;

import org.springframework.web.filter.OncePerRequestFilter;

import com.waterdragon.wannaeat_be_user_service.auth.jwt.service.JwtService;
import com.waterdragon.wannaeat_be_user_service.repository.UserTokenRepository;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

/**
 * /api/users/reissue 요청에 대해서만 작동하는 refreshToken 검증 필터
 *
 */
@Slf4j
@RequiredArgsConstructor
public class JwtAuthenticationProcessingFilter extends OncePerRequestFilter {

	// 필터 진행 XX URL
	private static final String NO_CHECK_URL = "/api/public/";
	private static final String REISSUE_URL = "/api/users/reissue";

	private final JwtService jwtService;
	private final UserTokenRepository userTokenRepository;

	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response,
		FilterChain filterChain) throws ServletException, IOException {

		// /api/public/users 요청과 /api/users/reissue를 제외한 /users 요청에 대해선 다음 필터 호출 후 return으로 다음 프로세스 막기
		if (request.getRequestURI().startsWith(NO_CHECK_URL) || !request.getRequestURI().equals(REISSUE_URL)) {
			filterChain.doFilter(request, response);
			return;
		}

		// 사용자 요청에서 refreshToken 추출 및 토큰 유효성 검증
		String refreshToken = jwtService.extractRefreshTokenFromCookies(request)
			.filter(jwtService::isTokenValid)
			.orElse(null);

		log.info("refreshToken: {}", refreshToken);

		// refreshToken 요청 없거나, 유효하지 않을 때 처리
		if (refreshToken == null) {
			sendUnauthorizedErrorResponse(response, "refreshToken 요청이 없거나, 유효하지 않습니다.");
			return;
		}

		// refreshToken이 있고 유효한 경우는, 사용자가 access가 만료되어서 reissue 요청을 보낸 경우 밖에 없다고 판단.
		validateRefreshTokenAndReIssueTokens(response, refreshToken);
	}

	/**
	 * refreshToken 유효성 검증 및 access, refresh 재발급 메서드
	 *
	 * @param response
	 * @param refreshToken
	 */
	private void validateRefreshTokenAndReIssueTokens(HttpServletResponse response, String refreshToken) {
		// userToken DB에서 해당 refreshToken 찾았을 때
		userTokenRepository.findByRefreshToken(refreshToken)
			.ifPresentOrElse(
				userToken -> {
					String reIssuedRefreshToken = jwtService.reIssueAndUpdateRefreshToken(userToken);
					String reIssuedAccessToken = jwtService.reIssueAccessToken(userToken);
					jwtService.sendAccessAndRefreshToken(response, reIssuedAccessToken, reIssuedRefreshToken);
				},
				() -> {
					sendUnauthorizedErrorResponse(response, "refreshToken이 만료되었습니다.");
				}
			);

	}

	/**
	 * 401 Unauthorized 응답을 전송하는 메서드
	 *
	 * @param response HttpServletResponse 객체
	 * @param errorMessage 오류 메시지
	 */
	private void sendUnauthorizedErrorResponse(HttpServletResponse response, String errorMessage) {
		response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
		response.setContentType("application/json");
		response.setCharacterEncoding("UTF-8");
		try {
			response.getWriter().write("{\"error\": \"" + errorMessage + "\"}");
		} catch (IOException e) {
			e.printStackTrace();
		}
	}

}
