package com.waterdragon.wannaeat_be_reservation_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class WannaeatBeReservationServiceApplication {

	public static void main(String[] args) {
		SpringApplication.run(WannaeatBeReservationServiceApplication.class, args);
	}

}
