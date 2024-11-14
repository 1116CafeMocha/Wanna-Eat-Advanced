package com.waterdragon.wannaeat_be_user_service.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.oauth2.client.web.OAuth2AuthorizationRequestResolver;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsUtils;

import com.waterdragon.wannaeat_be_user_service.auth.jwt.filter.JwtAuthenticationProcessingFilter;
import com.waterdragon.wannaeat_be_user_service.auth.jwt.service.JwtService;
import com.waterdragon.wannaeat_be_user_service.auth.oauth2.handler.CustomOAuth2AuthorizationRequestResolver;
import com.waterdragon.wannaeat_be_user_service.auth.oauth2.handler.OAuth2LoginFailureHandler;
import com.waterdragon.wannaeat_be_user_service.auth.oauth2.handler.OAuth2LoginSuccessHandler;
import com.waterdragon.wannaeat_be_user_service.auth.oauth2.service.CustomOAuth2UserService;
import com.waterdragon.wannaeat_be_user_service.repository.UserRepository;
import com.waterdragon.wannaeat_be_user_service.repository.UserTokenRepository;

import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

	private final JwtService jwtService;
	private final CustomOAuth2UserService customOAuth2UserService;
	private final OAuth2LoginSuccessHandler oAuth2LoginSuccessHandler;
	private final OAuth2LoginFailureHandler oAuth2LoginFailureHandler;
	private final CustomOAuth2AuthorizationRequestResolver customOAuth2AuthorizationRequestResolver;

	private final UserRepository userRepository;
	private final UserTokenRepository userTokenRepository;

	@Bean
	public JwtAuthenticationProcessingFilter jwtAuthenticationProcessingFilter() {
		JwtAuthenticationProcessingFilter jwtAuthenticationFilter = new JwtAuthenticationProcessingFilter(jwtService,
			userTokenRepository);
		return jwtAuthenticationFilter;
	}

	@Bean
	public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {

		http
			.cors().and()
			.formLogin(AbstractHttpConfigurer::disable) // FormLogin 사용 X
			.httpBasic(AbstractHttpConfigurer::disable) // httpBasic 사용 X
			.csrf(AbstractHttpConfigurer::disable) // csrf 보안 사용 X

			// 세션 사용하지 않으므로 STATELESS로 설정
			.sessionManagement(
				sessionManagement -> sessionManagement.sessionCreationPolicy(SessionCreationPolicy.STATELESS))

			// URL 엔드포인트별 API 권한 관리
			.authorizeHttpRequests(authorize -> authorize
				.requestMatchers(CorsUtils::isPreFlightRequest).permitAll()

				// 기본 페이지
				.requestMatchers("/", "/favicon.ico", "/api/health-check").permitAll()
				.requestMatchers("/api/users/**", "/api/public/users/**", "/internal/**").permitAll()

				// swagger 설정
				.requestMatchers("/swagger-ui/**", "/v3/api-docs/**").permitAll()

				.anyRequest().authenticated()// 위의 경로 이외에는 모두 인증된 사용자만 접근 가능
			)

			// 소셜 로그인
			.oauth2Login(oauth2 -> oauth2
				.authorizationEndpoint(authorizationEndpoint ->
					authorizationEndpoint
						.authorizationRequestResolver(customOAuth2AuthorizationRequestResolver))
				.userInfoEndpoint(userInfoEndpoint -> userInfoEndpoint.userService(customOAuth2UserService))
				.successHandler(oAuth2LoginSuccessHandler)
				.failureHandler(oAuth2LoginFailureHandler)
				.redirectionEndpoint().baseUri("/api/public/users/login/oauth2/code/**")
			)

			// 예외 처리
			.exceptionHandling(exceptionHandling -> exceptionHandling
				.authenticationEntryPoint((request, response, authException) -> {
					response.setContentType("application/json");
					response.setCharacterEncoding("UTF-8");
					response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
					response.getWriter().write("{\"error\": \"Unauthorized\", \"message\": \"Security Config 미인증.\"}");
				})
			);

		// JWT 인증 필터를 UsernamePasswordAuthenticationFilter 앞단에 추가.
		http.addFilterBefore(jwtAuthenticationProcessingFilter(), UsernamePasswordAuthenticationFilter.class);

		return http.build();
	}

}
