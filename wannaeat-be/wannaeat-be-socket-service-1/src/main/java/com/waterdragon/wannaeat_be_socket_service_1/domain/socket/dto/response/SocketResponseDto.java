package com.waterdragon.wannaeat_be_socket_service_1.domain.socket.dto.response;

import com.waterdragon.wannaeat_be_socket_service_1.domain.socket.domain.enums.SocketType;

import lombok.Getter;
import lombok.experimental.SuperBuilder;

@Getter
@SuperBuilder
public class SocketResponseDto {

	private SocketType socketType;
}
