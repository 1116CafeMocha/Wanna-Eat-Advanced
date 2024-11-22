package com.waterdragon.wannaeat_be_socket_service_1.domain.socket.dto.response;

import lombok.Getter;
import lombok.experimental.SuperBuilder;

@Getter
@SuperBuilder
public class OrderRegisterResponseDto extends SocketResponseDto {

	private String message;
}
