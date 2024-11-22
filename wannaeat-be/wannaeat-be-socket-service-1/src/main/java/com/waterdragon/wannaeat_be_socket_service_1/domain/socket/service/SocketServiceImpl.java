package com.waterdragon.wannaeat_be_socket_service_1.domain.socket.service;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessageSendingOperations;
import org.springframework.stereotype.Service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.waterdragon.wannaeat_be_socket_service_1.client.AlarmServiceClient;
import com.waterdragon.wannaeat_be_socket_service_1.client.OrderServiceClient;
import com.waterdragon.wannaeat_be_socket_service_1.client.ReservationServiceClient;
import com.waterdragon.wannaeat_be_socket_service_1.client.RestaurantServiceClient;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.request.AlarmFcmSendRequestInternalDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.request.AlarmRegisterRequestInternalDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.request.OrderRegisterInternalRequestDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.RestaurantDetailIdNameInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.domain.enums.AlarmType;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.dto.request.OrderRegisterRequestDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.OrderParticipantDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.ReservationIdDetailLockInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.ReservationShareDataDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.RestaurantDetailDepositNameInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.exception.error.ReservationNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.client.exception.error.ReservationParticipantNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.client.exception.error.RestaurantNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.domain.Cart;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.domain.CartMenu;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.dto.response.CartDetailResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.service.CartService;
import com.waterdragon.wannaeat_be_socket_service_1.domain.chatmessage.dto.response.ChatMessageListResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.chatmessage.service.ChatMessageService;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.OrderListResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.socket.domain.enums.SocketType;
import com.waterdragon.wannaeat_be_socket_service_1.domain.socket.dto.response.OrderRegisterResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.socket.dto.response.ShareDataResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.CartNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.MenuNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.global.redis.RedisService;
import com.waterdragon.wannaeat_be_socket_service_1.global.response.ResponseDto;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class SocketServiceImpl implements SocketService {

	private static final String CART_KEY_PREFIX = "cart_";

	private final ChatMessageService chatMessageService;
	private final CartService cartService;
	private final ReservationServiceClient reservationServiceClient;
	private final RestaurantServiceClient restaurantServiceClient;
	private final OrderServiceClient orderServiceClient;
	private final RedisService redisService;
	private final SimpMessageSendingOperations sendingOperations;
	private final AlarmServiceClient alarmServiceClient;

	/**
	 * 공유 url 접속 시 모든 데이터(채팅, 장바구니) 불러오기 메소드
	 *
	 * @param reservationUrl 예약 url
	 * @return 모든 데이터 정보
	 */
	@Override
	public ShareDataResponseDto getShareData(String reservationUrl, Long chatSize, Long chatPage) {

		ResponseEntity<ResponseDto<ReservationShareDataDetailInternalResponseDto>> reservationResponseEntity =
			reservationServiceClient.getDetailReservationShareDataByUrl(reservationUrl);
		if (reservationResponseEntity == null || reservationResponseEntity.getBody() == null ||
		reservationResponseEntity.getBody().getData() == null) {
			throw new ReservationNotFoundException("해당 url의 예약이 존재하지 않습니다. url : " + reservationUrl);
		}
		
		// 식당 이름 불러오기
		ResponseEntity<ResponseDto<RestaurantDetailDepositNameInternalResponseDto>> restaurantResponseEntity =
			restaurantServiceClient.getDetailDepositNameById(
				reservationResponseEntity.getBody().getData().getRestaurantId());
		if (restaurantResponseEntity == null || restaurantResponseEntity.getBody() == null ||
		restaurantResponseEntity.getBody().getData() == null) {
			throw new RestaurantNotFoundException("해당 id의 식당이 존재하지 않습니다. id : " +
				reservationResponseEntity.getBody().getData().getRestaurantId());
		}

		// 페이징 처리된 채팅 메시지 가져오기
		ChatMessageListResponseDto chatMessageListResponseDto = chatMessageService.getListChatMessage(
			reservationUrl, chatSize, chatPage);

		// 장바구니 가져오기
		CartDetailResponseDto cartDetailResponseDto = cartService.getDetailCartByReservationUrl(reservationUrl);

		// 주문서 가져오기
		ResponseEntity<ResponseDto<OrderListResponseDto>> orderBillResponseEntity =
			orderServiceClient.getListOrderBillByReservationId(reservationResponseEntity.getBody().getData().getReservationId());
		if (orderBillResponseEntity == null || orderBillResponseEntity.getBody() == null ||
			orderBillResponseEntity.getBody().getData() == null || orderBillResponseEntity.getBody().getData().getOrderDetailResponseDtos() == null) {
			throw new RestaurantNotFoundException("해당 예약의 주문들이 존재하지 않습니다. 예약 id : " + reservationResponseEntity.getBody().getData().getReservationId());
		}

		return ShareDataResponseDto.builder()
			.restaurantId(reservationResponseEntity.getBody().getData().getRestaurantId())
			.restaurantName(restaurantResponseEntity.getBody().getData().getRestaurantName())
			.reservationId(reservationResponseEntity.getBody().getData().getReservationId())
			.reservationDate(reservationResponseEntity.getBody().getData().getReservationDate())
			.reservationStartTime(reservationResponseEntity.getBody().getData().getStartTime())
			.reservationEndTime(reservationResponseEntity.getBody().getData().getEndTime())
			.chatMessageListResponseDto(chatMessageListResponseDto)
			.cartDetailResponseDto(cartDetailResponseDto)
			.orderListResponseDto(orderBillResponseEntity.getBody().getData())
			.build();
	}

	/**
	 * 주문 넣기 (장바구니 -> 주문서)
	 *
	 * @param orderRegisterRequestDto
	 */
	@Override
	public void registerOrder(OrderRegisterRequestDto orderRegisterRequestDto) {

		boolean prepareRequest = orderRegisterRequestDto.getPrepareRequest().equals(Boolean.TRUE);
		String reservationUrl = orderRegisterRequestDto.getReservationUrl();

		// url로 Reservation 조회하는 시점에 비관적 락 사용 (같은 url이라면 다음 트랜잭션은 여기서 대기)
		ResponseEntity<ResponseDto<ReservationIdDetailLockInternalResponseDto>> reservationLockResponseEntity =
			reservationServiceClient.getDetailReservationIdLockByUrl(reservationUrl);
		if (reservationLockResponseEntity == null || reservationLockResponseEntity.getBody() == null
		|| reservationLockResponseEntity.getBody().getData() == null) {
			throw new ReservationNotFoundException("해당 예약은 존재하지 않거나 퇴실처리 되었습니다. 예약 url : " + reservationUrl);
		}

		String cartKey = CART_KEY_PREFIX + reservationUrl;
		Object cachedObject = redisService.getValue(cartKey);

		ObjectMapper objectMapper = new ObjectMapper();
		Cart cart = objectMapper.convertValue(cachedObject, Cart.class);

		// Cart 존재 안함 (동시에 들어온 2번째 트랜잭션이라면 Cart가 삭제되고 존재하지 않아서 예외 던지면서 종료)
		if (cart == null) {
			throw new CartNotFoundException("장바구니가 현재 존재하지 않습니다. 예약 url : " + reservationUrl);
		}

		// 각 Cart 데이터를 orders 테이블에 저장
		for (Map.Entry<Long, Map<Long, CartMenu>> entry : cart.getCartElements().entrySet()) {
			Long orderParticipantId = entry.getKey();
			Map<Long, CartMenu> menuMap = entry.getValue();

			ResponseEntity<ResponseDto<OrderParticipantDetailInternalResponseDto>> orderParticipantResponseEntity =
				reservationServiceClient.getDetailOrderParticipantById(orderParticipantId);
			if (orderParticipantResponseEntity == null || orderParticipantResponseEntity.getBody() == null
			|| orderParticipantResponseEntity.getBody().getData() == null) {
				throw new ReservationParticipantNotFoundException("해당 참가자 존재 안함. orderParticipantId : " + orderParticipantId);
			}

			// 각 메뉴에 대해서 처리
			for (Map.Entry<Long, CartMenu> menuEntry : menuMap.entrySet()) {
				Long menuId = menuEntry.getKey();
				CartMenu cartMenu = menuEntry.getValue();

				if (!restaurantServiceClient.validateMenuByMenuId(menuId)) {
					throw new MenuNotFoundException("해당 메뉴가 존재하지 않습니다. 메뉴 id : " + menuId);
				}

				OrderRegisterInternalRequestDto orderRegisterInternalRequestDto =
					OrderRegisterInternalRequestDto.builder()
						.reservationId(reservationLockResponseEntity.getBody().getData().getReservationId())
						.reservationParticipantId(orderParticipantResponseEntity.getBody().getData().getReservationParticipantId())
						.menuId(menuId)
						.totalCnt(cartMenu.getMenuCnt())
						.prepareRequest(prepareRequest)
						.build();
				log.info("orderRegisterInternalRequestDto : " + orderRegisterInternalRequestDto);

				orderServiceClient.registerOrder(orderRegisterInternalRequestDto);

				AlarmRegisterRequestInternalDto alarmRegisterRequestInternalDto = AlarmRegisterRequestInternalDto.builder()
						.userId(orderRegisterInternalRequestDto.getReservationParticipantId())
							.menuId(orderRegisterInternalRequestDto.getMenuId())
								.alarmType(AlarmType.ORDER_ADDED)
									.reservationId(orderRegisterInternalRequestDto.getReservationId())
										.build();
				alarmServiceClient.registerAlarm(alarmRegisterRequestInternalDto);

			}
		}

		ResponseEntity<ResponseDto<RestaurantDetailIdNameInternalResponseDto>> restaurantResponseEntity =
			restaurantServiceClient.getRestaurantNameByRestaurantId(
				reservationLockResponseEntity.getBody().getData().getRestaurantId());

		AlarmFcmSendRequestInternalDto alarmFcmSendRequestInternalDto = AlarmFcmSendRequestInternalDto.builder()
			.userId(restaurantResponseEntity.getBody().getData().getUserId())
			.reservationId(reservationLockResponseEntity.getBody().getData().getReservationId())
			.alarmType(AlarmType.ORDER_ADDED)
			.build();
		alarmServiceClient.sendFcm(alarmFcmSendRequestInternalDto);

		// Redis에서 장바구니 제거
		redisService.deleteValue(cartKey);

		// 주문되었음 알림 보내기
		OrderRegisterResponseDto orderRegisterResponseDto = OrderRegisterResponseDto.builder()
			.socketType(SocketType.ORDER)
			.message("장바구니 모든 내역이 주문 처리되었습니다. 주문서를 갱신하시겠습니까?")
			.build();

		sendingOperations.convertAndSend("/topic/reservations/" + orderRegisterRequestDto.getReservationUrl(),
			orderRegisterResponseDto);
	}
}
