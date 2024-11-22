package com.waterdragon.wannaeat_be_user_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class WannaeatBeUserServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(WannaeatBeUserServiceApplication.class, args);
	}

}
