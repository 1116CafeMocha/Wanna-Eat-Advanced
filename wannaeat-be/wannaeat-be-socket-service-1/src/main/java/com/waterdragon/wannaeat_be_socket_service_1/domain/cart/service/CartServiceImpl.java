package com.waterdragon.wannaeat_be_socket_service_1.domain.cart.service;

import java.time.Duration;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessageSendingOperations;
import org.springframework.stereotype.Service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.waterdragon.wannaeat_be_socket_service_1.client.ReservationServiceClient;
import com.waterdragon.wannaeat_be_socket_service_1.client.RestaurantServiceClient;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.CartMenuDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.OrderParticipantDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.dto.internal.response.ReservationReservationParticipantInternalResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.client.exception.error.ReservationNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.client.exception.error.ReservationParticipantNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.domain.Cart;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.domain.CartMenu;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.dto.request.CartClearRequestDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.dto.request.CartDeleteRequestDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.dto.request.CartRegisterRequestDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.dto.response.CartDetailResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.dto.response.CartElementResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.dto.response.CartMenuResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.cart.dto.response.CartResponseDto;
import com.waterdragon.wannaeat_be_socket_service_1.domain.socket.domain.enums.SocketType;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.CartMenuCntMinusException;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.CartMenuNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.CartMenuPlusMinusException;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.CartNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.MenuNotBelongToRestaurantException;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.MenuNotFoundException;
import com.waterdragon.wannaeat_be_socket_service_1.global.exception.error.ReservationParticipantNotMatchReservationException;
import com.waterdragon.wannaeat_be_socket_service_1.global.redis.RedisService;
import com.waterdragon.wannaeat_be_socket_service_1.global.response.ResponseDto;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
@RequiredArgsConstructor
public class CartServiceImpl implements CartService {

	private final ReservationServiceClient reservationServiceClient;
	private final RestaurantServiceClient restaurantServiceClient;
	@Value("${spring.cart-expiration-millis}")
	private int cartExpirationMillis;

	private final SimpMessageSendingOperations sendingOperations;
	private final RedisService redisService;

	private static final String CART_KEY_PREFIX = "cart_";

	/**
	 * 소켓 요청 들어왔을 때, Redis 장바구니 업데이트 메소드
	 *
	 * @param cartRegisterRequestDto
	 */
	@Override
	public void registerCart(CartRegisterRequestDto cartRegisterRequestDto) {

		ResponseEntity<ResponseDto<ReservationReservationParticipantInternalResponseDto>> reservationResponseEntity =
			reservationServiceClient.getDetailReservationReservationParticipantByUrlId(
				cartRegisterRequestDto.getReservationUrl(), cartRegisterRequestDto.getReservationParticipantId());
		if (reservationResponseEntity == null || reservationResponseEntity.getBody() == null ||
		reservationResponseEntity.getBody().getData() == null) {
			throw new ReservationNotFoundException("해당 예약이 존재하지 않거나, 유효하지 않습니다. 예약 url : " + cartRegisterRequestDto.getReservationUrl()
			+ " 참가자 id : " + cartRegisterRequestDto.getReservationParticipantId());
		}

		ResponseEntity<ResponseDto<CartMenuDetailInternalResponseDto>> menuResponseEntity =
			restaurantServiceClient.getDetailCartMenuById(cartRegisterRequestDto.getMenuId());
		if (menuResponseEntity == null || menuResponseEntity.getBody() == null ||
		menuResponseEntity.getBody().getData() == null) {
			throw new MenuNotFoundException("해당 메뉴가 존재하지 않습니다. 메뉴 id : " + cartRegisterRequestDto.getMenuId());
		}

		if (reservationResponseEntity.getBody().getData().getRestaurantId()
		!= menuResponseEntity.getBody().getData().getRestaurantId()) {
			throw new MenuNotBelongToRestaurantException("해당 메뉴가 해당 식당에 존재하지 않습니다.");
		}

		// 증감량 +1, -1 아닌지 확인
		if (cartRegisterRequestDto.getMenuPlusMinus() != 1 && cartRegisterRequestDto.getMenuPlusMinus() != -1) {
			throw new CartMenuPlusMinusException("증감량은 +1이거나 -1이어야 합니다.");
		}

		// Redis에서 Cart 찾기
		String cartKey = CART_KEY_PREFIX + reservationResponseEntity.getBody().getData().getReservationUrl();
		// Object -> Cart 형 변환
		Object cachedObject = redisService.getValue(cartKey);
		ObjectMapper objectMapper = new ObjectMapper();
		Cart cart = objectMapper.convertValue(cachedObject, Cart.class);

		// Cart가 없으면 새로 생성
		if (cart == null) {
			cart = Cart.builder()
				.reservationId(reservationResponseEntity.getBody().getData().getReservationId())
				.cartElements(new HashMap<>())
				.cartTotalPrice(0)
				.build();
		}

		// Cart에서 CartElement 가져오기 (해당 참가자의 cartElement) 가져오기
		Map<Long, Map<Long, CartMenu>> cartElements = cart.getCartElements();
		Map<Long, CartMenu> cartElement = cartElements.getOrDefault(
			reservationResponseEntity.getBody().getData().getReservationParticipantId(), new HashMap<>());

		// 해당 메뉴에 대한 CartMenu 객체 수정하거나 생성해서 cartElement 만들기
		CartMenu cartMenu = cartElement.get(menuResponseEntity.getBody().getData().getMenuId());
		if (cartMenu != null) {
			// 기존 메뉴가 있을 때
			int newMenuCnt = (int)(cartMenu.getMenuCnt() + cartRegisterRequestDto.getMenuPlusMinus());
			if (newMenuCnt < 0) {
				throw new CartMenuCntMinusException("메뉴의 재고수량은 음수가 될 수 없습니다.");
			}
			// 수량, 가격만 업데이트
			cartMenu.setMenuCnt(newMenuCnt);
			cartMenu.setMenuTotalPrice(newMenuCnt * cartMenu.getMenuPrice());
		} else {
			// 기존 메뉴가 없을 때
			if (cartRegisterRequestDto.getMenuPlusMinus() == -1) {
				throw new CartMenuCntMinusException("메뉴의 재고수량은 음수가 될 수 없습니다.");
			}
			// CartMenu 정보 새로 만들기
			cartMenu = CartMenu.builder()
				.menuId(menuResponseEntity.getBody().getData().getMenuId())
				.menuName(menuResponseEntity.getBody().getData().getName())
				.menuImage(menuResponseEntity.getBody().getData().getImage())
				.menuPrice(menuResponseEntity.getBody().getData().getPrice())
				.menuCnt(cartRegisterRequestDto.getMenuPlusMinus().intValue())
				.menuTotalPrice(cartRegisterRequestDto.getMenuPlusMinus().intValue() * menuResponseEntity.getBody().getData().getPrice())
				.build();
			cartElement.put(menuResponseEntity.getBody().getData().getMenuId(), cartMenu);
		}

		// cartElement 수정
		cartElements.put(reservationResponseEntity.getBody().getData().getReservationParticipantId(), cartElement);

		// 총 가격 업데이트
		int totalPrice =
			cart.getCartTotalPrice() + (cartRegisterRequestDto.getMenuPlusMinus().intValue() * menuResponseEntity.getBody().getData().getPrice());
		cart.setCartTotalPrice(totalPrice);

		// Redis에 장바구니 저장
		redisService.setValue(cartKey, cart,
			Duration.ofMillis(cartExpirationMillis)); // 추후에 주문하기 눌렀을 때 존재하는지 확인하고 삭제 필수

		// CartElementResponseDto 응답 구성 (각자닉네임(String), 뭐시켰는지(Map<Long, menuRegisterResponseDto>)
		List<CartElementResponseDto> cartElementResponseDtos = new ArrayList<>();

		for (Map.Entry<Long, Map<Long, CartMenu>> entry : cartElements.entrySet()) {
			Long orderParticipantId = entry.getKey();
			ResponseEntity<ResponseDto<OrderParticipantDetailInternalResponseDto>> orderParticipantResponseEntity =
				reservationServiceClient.getDetailOrderParticipantById(orderParticipantId);
			if (orderParticipantResponseEntity == null || orderParticipantResponseEntity.getBody() == null ||
			orderParticipantResponseEntity.getBody().getData() == null) {
				throw new ReservationParticipantNotFoundException("장바구니의 reservationParticipantId: " + orderParticipantId + " 의 주문 인원이 존재하지 않습니다.");
			}

			// Map<Long, CartMenu> -> Map<Long, CartMenuRegisterReponseDto>
			Map<Long, CartMenu> cartMenuMap = entry.getValue();
			Map<Long, CartMenuResponseDto> dtoMenuMap = new HashMap<>();
			int participantTotalPrice = 0;

			for (Map.Entry<Long, CartMenu> menuEntry : cartMenuMap.entrySet()) {
				CartMenu cartMenuItem = menuEntry.getValue();
				CartMenuResponseDto cartMenuResponseDto = CartMenuResponseDto.builder()
					.menuId(cartMenuItem.getMenuId())
					.menuName(cartMenuItem.getMenuName())
					.menuImage(cartMenuItem.getMenuImage())
					.menuPrice(cartMenuItem.getMenuPrice())
					.menuCnt(cartMenuItem.getMenuCnt())
					.menuTotalPrice(cartMenuItem.getMenuTotalPrice())
					.build();

				participantTotalPrice += cartMenuItem.getMenuTotalPrice();

				dtoMenuMap.put(menuEntry.getKey(), cartMenuResponseDto);
			}

			// CartElementRegisterResponseDto 생성
			CartElementResponseDto cartElementResponseDto = CartElementResponseDto.builder()
				.reservationParticipantId(orderParticipantResponseEntity.getBody().getData().getReservationParticipantId())
				.reservationParticipantNickname(orderParticipantResponseEntity.getBody().getData().getReservationParticipantNickname())
				.menuInfo(dtoMenuMap)
				.participantTotalPrice(participantTotalPrice)
				.build();

			// List<CartElementRegisterResponseDto>에 추가
			cartElementResponseDtos.add(cartElementResponseDto);
		}

		CartResponseDto cartResponseDto = CartResponseDto.builder()
			.socketType(SocketType.CART)
			.reservationId(cart.getReservationId())
			.cartElements(cartElementResponseDtos)
			.cartTotalPrice(cart.getCartTotalPrice())
			.build();

		// 현재 구독 중인 모든 유저에게 증감 정보 전송
		sendingOperations.convertAndSend("/topic/reservations/" + reservationResponseEntity.getBody().getData().getReservationUrl(),
			cartResponseDto);
	}

	/**
	 * 장바구니 조회
	 *
	 * @param reservationUrl 예약 url
	 * @return CartResponseDto 장바구니
	 */
	@Override
	public CartDetailResponseDto getDetailCartByReservationUrl(String reservationUrl) {

		String cartKey = CART_KEY_PREFIX + reservationUrl;
		Object cachedObject = redisService.getValue(cartKey);
		ObjectMapper objectMapper = new ObjectMapper();
		Cart cart = objectMapper.convertValue(cachedObject, Cart.class);

		// Cart 존재 안함
		if (cart == null) {
			return null;
		}

		List<CartElementResponseDto> cartElementResponseDtos = new ArrayList<>();

		for (Map.Entry<Long, Map<Long, CartMenu>> entry : cart.getCartElements().entrySet()) {
			// 참가자 정보 조회
			Long orderParticipantId = entry.getKey();
			ResponseEntity<ResponseDto<OrderParticipantDetailInternalResponseDto>> orderParticipantResponseEntity =
				reservationServiceClient.getDetailOrderParticipantById(orderParticipantId);
			if (orderParticipantResponseEntity == null || orderParticipantResponseEntity.getBody() == null ||
				orderParticipantResponseEntity.getBody().getData() == null) {
				throw new ReservationParticipantNotFoundException("장바구니의 reservationParticipantId: " + orderParticipantId + " 의 주문 인원이 존재하지 않습니다.");
			}

			// 각 참가자의 메뉴 목록을 Dto로 반환
			Map<Long, CartMenu> cartMenuMap = entry.getValue();
			Map<Long, CartMenuResponseDto> dtoMenuMap = new HashMap<>();
			int participantTotalPrice = 0;

			// CartMenu -> CartMenuResponseDto
			for (Map.Entry<Long, CartMenu> menuEntry : cartMenuMap.entrySet()) {
				CartMenu cartMenuItem = menuEntry.getValue();
				CartMenuResponseDto cartMenuResponseDto = CartMenuResponseDto.builder()
					.menuId(cartMenuItem.getMenuId())
					.menuName(cartMenuItem.getMenuName())
					.menuImage(cartMenuItem.getMenuImage())
					.menuPrice(cartMenuItem.getMenuPrice())
					.menuCnt(cartMenuItem.getMenuCnt())
					.menuTotalPrice(cartMenuItem.getMenuTotalPrice())
					.build();

				participantTotalPrice += cartMenuItem.getMenuTotalPrice();

				dtoMenuMap.put(menuEntry.getKey(), cartMenuResponseDto);
			}

			// CartElementResponseDto 생성
			CartElementResponseDto cartElementResponseDto = CartElementResponseDto.builder()
				.reservationParticipantId(orderParticipantResponseEntity.getBody().getData().getReservationParticipantId())
				.reservationParticipantNickname(orderParticipantResponseEntity.getBody().getData().getReservationParticipantNickname())
				.menuInfo(dtoMenuMap)
				.participantTotalPrice(participantTotalPrice)
				.build();

			cartElementResponseDtos.add(cartElementResponseDto);
		}

		// 최종 CartDetailResponseDto 반환
		return CartDetailResponseDto.builder()
			.reservationId(cart.getReservationId())
			.cartElements(cartElementResponseDtos)
			.cartTotalPrice(cart.getCartTotalPrice())
			.build();
	}

	/**
	 * 장바구니 휴지통
	 *
	 * @param cartDeleteRequestDto 장바구니 휴지통 목록
	 */
	@Override
	public void deleteCart(CartDeleteRequestDto cartDeleteRequestDto) {

		ResponseEntity<ResponseDto<ReservationReservationParticipantInternalResponseDto>> reservationResponseEntity =
			reservationServiceClient.getDetailReservationReservationParticipantByUrlId(
				cartDeleteRequestDto.getReservationUrl(), cartDeleteRequestDto.getReservationParticipantId());
		if (reservationResponseEntity == null || reservationResponseEntity.getBody() == null ||
			reservationResponseEntity.getBody().getData() == null) {
			throw new ReservationNotFoundException("해당 예약이 존재하지 않거나, 유효하지 않습니다. 예약 url : " + cartDeleteRequestDto.getReservationUrl()
				+ " 참가자 id : " + cartDeleteRequestDto.getReservationParticipantId());
		}

		ResponseEntity<ResponseDto<CartMenuDetailInternalResponseDto>> menuResponseEntity =
			restaurantServiceClient.getDetailCartMenuById(cartDeleteRequestDto.getMenuId());
		if (menuResponseEntity == null || menuResponseEntity.getBody() == null ||
			menuResponseEntity.getBody().getData() == null) {
			throw new MenuNotFoundException("해당 메뉴가 존재하지 않습니다. 메뉴 id : " + cartDeleteRequestDto.getMenuId());
		}

		if (reservationResponseEntity.getBody().getData().getRestaurantId()
			!= menuResponseEntity.getBody().getData().getRestaurantId()) {
			throw new MenuNotBelongToRestaurantException("해당 메뉴가 해당 식당에 존재하지 않습니다.");
		}

		////

		// Redis에서 Cart 찾기
		String cartKey = CART_KEY_PREFIX + reservationResponseEntity.getBody().getData().getReservationUrl();
		// Object -> Cart 형 변환
		Object cachedObject = redisService.getValue(cartKey);
		ObjectMapper objectMapper = new ObjectMapper();
		Cart cart = objectMapper.convertValue(cachedObject, Cart.class);

		// Cart가 없으면 새로 생성
		if (cart == null) {
			throw new CartNotFoundException("해당 url의 장바구니가 존재하지 않습니다. 예약 url : " + cartDeleteRequestDto.getReservationUrl());
		}

		// Cart에서 CartElement 가져오기 (해당 참가자의 cartElement) 가져오기
		Map<Long, Map<Long, CartMenu>> cartElements = cart.getCartElements();
		Map<Long, CartMenu> cartElement = cartElements.getOrDefault(
			reservationResponseEntity.getBody().getData().getReservationParticipantId(), new HashMap<>());

		// 해당 메뉴에 대한 CartMenu 객체 수정하거나 생성해서 cartElement 만들기
		CartMenu cartMenu = cartElement.get(menuResponseEntity.getBody().getData().getMenuId());
		int removeMenuCnt = 0;
		if (cartMenu != null) {
			// 기존 메뉴가 있을 때
			removeMenuCnt = cartMenu.getMenuCnt();
			if (removeMenuCnt < 0) {
				throw new CartMenuCntMinusException("메뉴의 재고수량은 음수가 될 수 없습니다.");
			}
			// 수량, 가격만 업데이트
			cartMenu.setMenuCnt(0);
			cartMenu.setMenuTotalPrice(0);
			// 삭제
			cartElement.remove(menuResponseEntity.getBody().getData().getMenuId());
		} else {
			// 기존 메뉴가 없을 때
			throw new CartMenuNotFoundException("해당 장바구니 메뉴 존재 안함");
		}

		// cartElement 수정
		cartElements.put(reservationResponseEntity.getBody().getData().getReservationParticipantId(), cartElement);

		// 총 가격 업데이트
		int totalPrice =
			cart.getCartTotalPrice() - (removeMenuCnt * menuResponseEntity.getBody().getData().getPrice());
		cart.setCartTotalPrice(totalPrice);

		// Redis에 장바구니 저장
		redisService.setValue(cartKey, cart,
			Duration.ofMillis(cartExpirationMillis)); // 추후에 주문하기 눌렀을 때 존재하는지 확인하고 삭제 필수

		// CartElementResponseDto 응답 구성 (각자닉네임(String), 뭐시켰는지(Map<Long, menuRegisterResponseDto>)
		List<CartElementResponseDto> cartElementResponseDtos = new ArrayList<>();

		for (Map.Entry<Long, Map<Long, CartMenu>> entry : cartElements.entrySet()) {
			Long orderParticipantId = entry.getKey();
			ResponseEntity<ResponseDto<OrderParticipantDetailInternalResponseDto>> orderParticipantResponseEntity =
				reservationServiceClient.getDetailOrderParticipantById(orderParticipantId);
			if (orderParticipantResponseEntity == null || orderParticipantResponseEntity.getBody() == null ||
				orderParticipantResponseEntity.getBody().getData() == null) {
				throw new ReservationParticipantNotFoundException("장바구니의 reservationParticipantId: " + orderParticipantId + " 의 주문 인원이 존재하지 않습니다.");
			}

			// Map<Long, CartMenu> -> Map<Long, CartMenuRegisterReponseDto>
			Map<Long, CartMenu> cartMenuMap = entry.getValue();
			Map<Long, CartMenuResponseDto> dtoMenuMap = new HashMap<>();
			int participantTotalPrice = 0;

			for (Map.Entry<Long, CartMenu> menuEntry : cartMenuMap.entrySet()) {
				CartMenu cartMenuItem = menuEntry.getValue();
				CartMenuResponseDto cartMenuResponseDto = CartMenuResponseDto.builder()
					.menuId(cartMenuItem.getMenuId())
					.menuName(cartMenuItem.getMenuName())
					.menuImage(cartMenuItem.getMenuImage())
					.menuPrice(cartMenuItem.getMenuPrice())
					.menuCnt(cartMenuItem.getMenuCnt())
					.menuTotalPrice(cartMenuItem.getMenuTotalPrice())
					.build();

				participantTotalPrice += cartMenuItem.getMenuTotalPrice();

				dtoMenuMap.put(menuEntry.getKey(), cartMenuResponseDto);
			}

			// CartElementRegisterResponseDto 생성
			CartElementResponseDto cartElementResponseDto = CartElementResponseDto.builder()
				.reservationParticipantId(orderParticipantResponseEntity.getBody().getData().getReservationParticipantId())
				.reservationParticipantNickname(orderParticipantResponseEntity.getBody().getData().getReservationParticipantNickname())
				.menuInfo(dtoMenuMap)
				.participantTotalPrice(participantTotalPrice)
				.build();

			// List<CartElementRegisterResponseDto>에 추가
			cartElementResponseDtos.add(cartElementResponseDto);
		}

		CartResponseDto cartResponseDto = CartResponseDto.builder()
			.socketType(SocketType.CART)
			.reservationId(cart.getReservationId())
			.cartElements(cartElementResponseDtos)
			.cartTotalPrice(cart.getCartTotalPrice())
			.build();

		// 현재 구독 중인 모든 유저에게 증감 정보 전송
		sendingOperations.convertAndSend("/topic/reservations/" + reservationResponseEntity.getBody().getData().getReservationUrl(),
			cartResponseDto);
	}

	/**
	 * 내 장바구니 비우기
	 *
	 * @param cartClearRequestDto
	 */
	@Override
	public void clearCart(CartClearRequestDto cartClearRequestDto) {

		ResponseEntity<ResponseDto<ReservationReservationParticipantInternalResponseDto>> reservationResponseEntity =
			reservationServiceClient.getDetailReservationReservationParticipantByUrlId(
				cartClearRequestDto.getReservationUrl(), cartClearRequestDto.getReservationParticipantId());
		if (reservationResponseEntity == null || reservationResponseEntity.getBody() == null ||
			reservationResponseEntity.getBody().getData() == null) {
			throw new ReservationNotFoundException("해당 예약이 존재하지 않거나, 유효하지 않습니다. 예약 url : " + cartClearRequestDto.getReservationUrl()
				+ " 참가자 id : " + cartClearRequestDto.getReservationParticipantId());
		}

		// Redis에서 Cart 찾기
		String cartKey = CART_KEY_PREFIX + reservationResponseEntity.getBody().getData().getReservationUrl();
		// Object -> Cart 형 변환
		Object cachedObject = redisService.getValue(cartKey);
		ObjectMapper objectMapper = new ObjectMapper();
		Cart cart = objectMapper.convertValue(cachedObject, Cart.class);

		// Cart 없음.
		if (cart == null) {
			throw new CartNotFoundException("해당 url의 예약의 장바구니가 존재하지 않습니다. 예약 url : " + cartClearRequestDto.getReservationUrl());
		}

		Long participantId = reservationResponseEntity.getBody().getData().getReservationParticipantId();
		if (cart.getCartElements().containsKey(participantId)) { // 그 사람 시킨게 있을 때
			Map<Long, CartMenu> removedMenus = cart.getCartElements().remove(participantId);

			// cartTotalPrice 재계산
			int newTotalPrice = cart.getCartElements().values().stream()
				.flatMap(menuMap -> menuMap.values().stream())
				.mapToInt(CartMenu::getMenuTotalPrice)
				.sum();
			cart.setCartTotalPrice(newTotalPrice);

			redisService.setValue(cartKey, cart);
		} else { // map의 key에 존재안함.
			throw new ReservationParticipantNotMatchReservationException("해당 예약 참가자는 장바구니가 없습니다.");
		}

		// CartResponseDto 생성
		List<CartElementResponseDto> cartElementResponseDtos = cart.getCartElements().entrySet().stream()
			.map(entry -> {
				Long orderParticipantId = entry.getKey();
				ResponseEntity<ResponseDto<OrderParticipantDetailInternalResponseDto>> orderParticipantResponseEntity =
					reservationServiceClient.getDetailOrderParticipantById(orderParticipantId);
				if (orderParticipantResponseEntity == null || orderParticipantResponseEntity.getBody() == null ||
					orderParticipantResponseEntity.getBody().getData() == null) {
					throw new ReservationParticipantNotFoundException("장바구니의 reservationParticipantId: " + orderParticipantId + " 의 주문 인원이 존재하지 않습니다.");
				}

				// 메뉴 정보 생성
				Map<Long, CartMenuResponseDto> menuResponseDtoMap = entry.getValue().entrySet().stream()
					.collect(Collectors.toMap(
						Map.Entry::getKey,
						menuEntry -> CartMenuResponseDto.builder()
							.menuId(menuEntry.getValue().getMenuId())
							.menuName(menuEntry.getValue().getMenuName())
							.menuImage(menuEntry.getValue().getMenuImage())
							.menuPrice(menuEntry.getValue().getMenuPrice())
							.menuCnt(menuEntry.getValue().getMenuCnt())
							.menuTotalPrice(menuEntry.getValue().getMenuTotalPrice())
							.build()
					));

				// 각 참가자의 총 가격 계산
				int participantTotalPrice = entry.getValue().values().stream()
					.mapToInt(CartMenu::getMenuTotalPrice)
					.sum();

				return CartElementResponseDto.builder()
					.reservationParticipantId(orderParticipantId)
					.reservationParticipantNickname(orderParticipantResponseEntity.getBody().getData().getReservationParticipantNickname())
					.menuInfo(menuResponseDtoMap)
					.participantTotalPrice(participantTotalPrice)
					.build();
			})
			.collect(Collectors.toList());

		CartResponseDto cartResponseDto = CartResponseDto.builder()
			.reservationId(cart.getReservationId())
			.cartElements(cartElementResponseDtos)
			.cartTotalPrice(cart.getCartTotalPrice())
			.build();

		// 현재 구독 중인 모든 유저에게 증감 정보 전송
		sendingOperations.convertAndSend("/topic/reservations/" + reservationResponseEntity.getBody().getData().getReservationUrl(),
			cartResponseDto);
	}

	/**
	 * Redis 장바구니 삭제 메소드 (TEST용)
	 *
	 * @param reservationUrl 예약 url
	 */
	@Override
	public void removeCart(String reservationUrl) {
		String cartKey = CART_KEY_PREFIX + reservationUrl;
		Object cachedObject = redisService.getValue(cartKey);
		ObjectMapper objectMapper = new ObjectMapper();
		Cart cart = objectMapper.convertValue(cachedObject, Cart.class);

		if (cart != null) {
			log.info("해당 url 장바구니 존재함. cartKey : " + cartKey);
			redisService.deleteValue(cartKey);
		}
	}


}
