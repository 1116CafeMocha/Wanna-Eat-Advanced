package com.waterdragon.wannaeat_be_apigateway_service.filter;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.interfaces.DecodedJWT;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import reactor.core.publisher.Mono;

@Slf4j
@Component
@Order(1)  // 필터 순서 지정 (낮은 숫자가 먼저 실행됨)
@RequiredArgsConstructor
public class JwtAuthenticationProcessingFilter implements GlobalFilter {

	@Value("${jwt.secretKey}")
	private String secretKey;

	@Value("${jwt.access.header}")
	private String accessHeader;

	// Bearer
	private static final String BEARER = "Bearer ";

	// 해당 URL로 들어오는 요청은 필터 작동 X
	private static final String NO_CHECK_URL_PUBLIC = "/api/public/";
	private static final String NO_CHECK_URL_REISSUE = "/api/users/reissue";

	@Override
	public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
		ServerHttpRequest request = exchange.getRequest();
		String path = request.getURI().getPath();

		// /api/public/users 요청과 /api/users/reissue를 제외한 /users 요청에 대해선 다음 필터 호출 후 return으로 다음 프로세스 막기
		if (path.startsWith(NO_CHECK_URL_PUBLIC) || path.equals(NO_CHECK_URL_REISSUE)) {
			return chain.filter(exchange);
		}

		// accessToken header 추출 및 "Bearer " prefix 제거
		String accessToken = request.getHeaders().getFirst(accessHeader);
		if (accessToken != null && accessToken.startsWith(BEARER)) {
			accessToken = accessToken.replace(BEARER, "");
		}

		// 토큰 유효하지 않은 경우, 에러 응답 처리
		if (accessToken == null || !isTokenValid(accessToken)) {
			return sendUnauthorizedResponse(exchange, "gateway : accessToken이 존재하지 않거나, 만료되었습니다.");
		}

		// accessToken에서 userId 클레임을 추출
		String userId = getUserIdFromToken(accessToken);

		// userId를 헤더에 추가하여 요청을 새롭게 생성
		ServerHttpRequest modifiedRequest = exchange.getRequest().mutate()
			.header("userId", userId)
			.build();

		// 새로운 요청으로 교체하여 필터 체인 진행
		ServerWebExchange modifiedExchange = exchange.mutate().request(modifiedRequest).build();

		return chain.filter(modifiedExchange);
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
	 * JWT 토큰에서 userId 클레임을 추출하는 메서드
	 *
	 * @param token
	 * @return userId (String 형식)
	 */
	private String getUserIdFromToken(String token) {
		DecodedJWT decodedJWT = JWT.require(Algorithm.HMAC512(secretKey)).build().verify(token);
		return decodedJWT.getClaim("userId").asLong().toString(); // 클레임 키가 "userId"이고 Long type
	}

	/**
	 * 401 Unauthorized 응답을 전송하는 메서드
	 *
	 * @param exchange ServerWebExchange 객체
	 * @param errorMessage 오류 메시지
	 * @return Mono<Void> 응답 완료
	 */
	private Mono<Void> sendUnauthorizedResponse(ServerWebExchange exchange, String errorMessage) {
		exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);
		exchange.getResponse().getHeaders().setContentType(MediaType.APPLICATION_JSON);

		String jsonResponse = "{\"error\": \"" + errorMessage + "\"}";

		return exchange.getResponse().writeWith(
			Mono.just(exchange.getResponse()
				.bufferFactory()
				.wrap(jsonResponse.getBytes()))
		);
	}
}
