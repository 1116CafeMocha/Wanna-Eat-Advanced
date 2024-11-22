package com.waterdragon.wannaeat_be_socket_service_1;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class WannaeatBeSocketService1Application {

	public static void main(String[] args) {
		SpringApplication.run(WannaeatBeSocketService1Application.class, args);
	}

}
