package com.waterdragon.wannaeat_be_socket_service_1.domain.chatmessage.dto.response;

import org.springframework.data.domain.Page;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class ChatMessageListResponseDto {

	Page<ChatMessageDetailResponseDto> chatMessageDetailResponseDtos;
}
