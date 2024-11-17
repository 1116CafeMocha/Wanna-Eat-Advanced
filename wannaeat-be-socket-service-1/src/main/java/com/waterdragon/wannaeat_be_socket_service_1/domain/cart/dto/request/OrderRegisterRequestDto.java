package com.waterdragon.wannaeat_be_socket_service_1.domain.cart.dto.request;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class OrderRegisterRequestDto {

	private String reservationUrl;
	private Boolean prepareRequest;
}
