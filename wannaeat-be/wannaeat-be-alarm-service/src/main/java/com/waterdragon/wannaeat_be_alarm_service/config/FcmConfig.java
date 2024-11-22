package com.waterdragon.wannaeat_be_alarm_service.config;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;

import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Configuration
public class FcmConfig {

	@Value("${firebase.path}")
	private String FCM_KEY;

	@PostConstruct
	public void initialize() {
		try {
			if (FirebaseApp.getApps().isEmpty()) { // FirebaseApp이 초기화되지 않은 경우에만 초기화
				FirebaseOptions options = FirebaseOptions.builder()
					.setCredentials(
						GoogleCredentials.fromStream(new ClassPathResource(FCM_KEY).getInputStream())
					)
					.build();
				FirebaseApp.initializeApp(options);
				log.info("Fcm 설정 성공");
			} else {
				log.info("FirebaseApp already initialized");
			}
		} catch (IOException exception) {
			log.error("Fcm 연결 오류 {}", exception.getMessage());
		}
	}
}
