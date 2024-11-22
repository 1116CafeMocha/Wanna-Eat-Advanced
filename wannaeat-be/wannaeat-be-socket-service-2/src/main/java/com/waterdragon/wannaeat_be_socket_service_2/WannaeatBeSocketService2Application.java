package com.waterdragon.wannaeat_be_socket_service_2;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class WannaeatBeSocketService2Application {

	public static void main(String[] args) {
		SpringApplication.run(WannaeatBeSocketService2Application.class, args);
	}

}
