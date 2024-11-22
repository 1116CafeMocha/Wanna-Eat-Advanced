package com.waterdragon.wannaeat_be_user_service.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import net.nurigo.sdk.NurigoApp;
import net.nurigo.sdk.message.service.DefaultMessageService;

@Configuration
public class CoolSmsConfig {

	@Value("${coolsms.apiKey}")
	private String apiKey;

	@Value("${coolsms.apiSecret}")
	private String apiSecret;

	@Bean
	public DefaultMessageService messageService() {
		return NurigoApp.INSTANCE.initialize(apiKey, apiSecret, "https://api.coolsms.co.kr");
	}
}
