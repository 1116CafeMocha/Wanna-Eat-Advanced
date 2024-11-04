package com.waterdragon.wannaeat_be_statistic_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class WannaeatBeStatisticServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(WannaeatBeStatisticServiceApplication.class, args);
	}

}
