package com.waterdragon.wannaeat_be_socket_service_1.global.redis;

import java.time.Duration;

import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RedisService {

	// RedisTemplate 주입
	private final RedisTemplate<String, Object> redisTemplate;

	// 데이터 저장
	public void setValue(String key, Object value) {
		redisTemplate.opsForValue().set(key, value);
	}

	// 데이터 저장 (TTL 설정)
	public void setValue(String key, Object value, Duration duration) {
		redisTemplate.opsForValue().set(key, value, duration);
	}

	// 데이터 가져오기
	public Object getValue(String key) {
		return redisTemplate.opsForValue().get(key);
	}

	// 데이터 삭제
	public void deleteValue(String key) {
		redisTemplate.delete(key);
	}

	// 해당 키가 존재하는지 확인
	public boolean checkExistsKey(String key) {
		return redisTemplate.hasKey(key);
	}

}
