package com.waterdragon.wannaeat_be_socket_service_1.domain.cart.dto.response;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class CartMenuResponseDto {

	private Long menuId;
	private String menuName;
	private String menuImage;
	private int menuPrice;
	private int menuCnt;
	private int menuTotalPrice;
}
