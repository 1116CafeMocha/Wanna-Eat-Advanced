package com.waterdragon.wannaeat_be_socket_service_1.domain.chatmessage.service;

import com.waterdragon.wannaeat_be_socket_service_1.domain.chatmessage.dto.request.ChatMessageRegisterRequestDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.chatmessage.dto.response.ChatMessageListResponseDto;

public interface ChatMessageService {

	void registerChatMessage(
		ChatMessageRegisterRequestDto chatMessageRegisterRequestDto);

	ChatMessageListResponseDto getListChatMessage(String reservationUrl, Long chatSize, Long chatPage);
}
