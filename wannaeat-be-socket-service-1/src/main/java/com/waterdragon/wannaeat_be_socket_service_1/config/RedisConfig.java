package com.waterdragon.wannaeat_be_socket_service_1.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.connection.lettuce.LettuceConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.serializer.GenericJackson2JsonRedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;

@Configuration
public class RedisConfig {

	@Value("${redis.host}")
	private String host;
	@Value("${redis.port}")
	private int port;

	// Redis 연결 설정
	@Bean
	public RedisConnectionFactory redisConnectionFactory() {
		return new LettuceConnectionFactory(host, port);
	}

	// RedisTemplate 설정
	@Bean
	public RedisTemplate<String, Object> restTemplate() {
		RedisTemplate<String, Object> redisTemplate = new RedisTemplate<>();
		redisTemplate.setConnectionFactory(redisConnectionFactory());

		// Custom ObjectMapper를 사용한 GenericJackson2JsonRedisSerializer
		GenericJackson2JsonRedisSerializer customSerializer =
			new GenericJackson2JsonRedisSerializer(CustomObjectMapper.createObjectMapper());

		// Key, Value의 직렬화 방식 설정
		redisTemplate.setKeySerializer(new StringRedisSerializer());
		redisTemplate.setValueSerializer(customSerializer);

		// HashKey와 HashValue의 직렬화 방식 설정
		redisTemplate.setHashKeySerializer(new StringRedisSerializer());
		redisTemplate.setHashValueSerializer(customSerializer);

		redisTemplate.afterPropertiesSet();

		return redisTemplate;
	}
}
