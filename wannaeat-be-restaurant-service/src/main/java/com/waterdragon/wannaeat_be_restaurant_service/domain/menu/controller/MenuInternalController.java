package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.controller;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.request.MenuNameMapInternalRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response.CartMenuDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response.MenuDetailIdPriceRestaurantNameInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response.MenuDetailNameInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response.MenuNameMapInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response.OrderMenuDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.domain.Menu;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.internal.detail.MenuDetailAllInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.repository.MenuRepository;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.service.MenuService;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.repository.RestaurantRepository;
import com.waterdragon.wannaeat_be_restaurant_service.response.ResponseDto;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/internal")
public class MenuInternalController {

	private final MenuService menuService;
	private final MenuRepository menuRepository;
	private final RestaurantRepository restaurantRepository;

	/**
	 * 메뉴 1개 이름 불러오기
	 *
	 * @param menuId
	 * @return
	 */
	@GetMapping("/menus/{menuId}")
	ResponseEntity<ResponseDto<MenuDetailNameInternalResponseDto>> getMenuNameByMenuId(
		@PathVariable(name = "menuId") Long menuId) {

		String menuName = null;
		Optional<Menu> menu = menuRepository.findByMenuIdAndDeletedFalse(menuId);
		if (menu.isPresent()) {
			menuName = menu.get().getName();
		}

		MenuDetailNameInternalResponseDto menuDetailNameInternalResponseDto = MenuDetailNameInternalResponseDto.builder()
			.menuName(menuName)
			.build();

		ResponseDto<MenuDetailNameInternalResponseDto> responseDto = ResponseDto.<MenuDetailNameInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("메뉴 이름 정보")
			.data(menuDetailNameInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 메뉴 id별 Map 불러오기
	 *
	 * @param menuNameMapInternalRequestDto
	 * @return
	 */
	@PostMapping("/menus/name-map")
	ResponseEntity<ResponseDto<MenuNameMapInternalResponseDto>> getMapMenuNameByIds(
		@Valid @RequestBody MenuNameMapInternalRequestDto menuNameMapInternalRequestDto) {

		MenuNameMapInternalResponseDto menuNameMapInternalResponseDto =
			menuService.getMapMenuNameByIds(menuNameMapInternalRequestDto);

		ResponseDto<MenuNameMapInternalResponseDto> responseDto = ResponseDto.<MenuNameMapInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("메뉴 이름 Map 정보")
			.data(menuNameMapInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);

	}

	/**
	 * 메뉴 id, price 리턴
	 *
	 * @param menuId
	 * @return
	 */
	@GetMapping("/menus/{menuId}/id-price")
	ResponseEntity<ResponseDto<MenuDetailIdPriceRestaurantNameInternalResponseDto>> getDetailMenuIdPriceById(
		@PathVariable(name = "menuId") Long menuId) {

		MenuDetailIdPriceRestaurantNameInternalResponseDto menuDetailIdPriceRestaurantNameInternalResponseDto =
			menuService.getDetailMenuIdPriceById(menuId);

		ResponseDto<MenuDetailIdPriceRestaurantNameInternalResponseDto> responseDto = ResponseDto.<MenuDetailIdPriceRestaurantNameInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("메뉴 id, 가격 정보, 식당 이름 정보")
			.data(menuDetailIdPriceRestaurantNameInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);

	}

	/**
	 * 식당 메뉴 목록 정보 조회 API
	 * @param restaurantId 식당 id
	 * @return
	 */
	@GetMapping("/menus/restaurants/{restaurantId}")
	public ResponseEntity<ResponseDto<List<MenuDetailAllInternalResponseDto>>> getMenuDetailByRestaurantId(
		@PathVariable(name = "restaurantId") Long restaurantId) {

		List<MenuDetailAllInternalResponseDto> menuList = new ArrayList<>();
		List<Menu> menus = restaurantRepository.findByRestaurantId(restaurantId).get().getMenus();

		if (menus != null) {
			menuList = menus.stream()
				.map(menu -> new MenuDetailAllInternalResponseDto(
					menu.getMenuId(),
					menu.getMenuCategory().getCategoryName(),
					menu.getName(),
					menu.getPrice(),
					menu.getImage()
				))
				.toList();
		}

		ResponseDto<List<MenuDetailAllInternalResponseDto>> responseDto = ResponseDto.<List<MenuDetailAllInternalResponseDto>>builder()
			.status(HttpStatus.OK.value())
			.message("식당 메뉴 정보")
			.data(menuList)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 장바구니 추가 메뉴 항목 정보 불러오기 API
	 *
	 * @param menuId
	 * @return
	 */
	@GetMapping("/menus/{menuId}/cart")
	ResponseEntity<ResponseDto<CartMenuDetailInternalResponseDto>> getDetailCartMenuById(
		@PathVariable(name = "menuId") Long menuId) {

		CartMenuDetailInternalResponseDto dto = null;

		Menu menu = menuRepository.findById(menuId)
			.orElse(null);
		if (menu != null) {
			dto = CartMenuDetailInternalResponseDto.builder()
				.menuId(menu.getMenuId())
				.menuCategoryId(menu.getMenuCategory().getCategoryId())
				.name(menu.getName())
				.image(menu.getImage())
				.price(menu.getPrice())
				.restaurantId(menu.getRestaurant().getRestaurantId())
				.build();
		}

		ResponseDto<CartMenuDetailInternalResponseDto> responseDto = ResponseDto.<CartMenuDetailInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("장바구니 추가 메뉴 항목 정보")
			.data(dto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	@GetMapping("/menus/{menuId}/order")
	ResponseEntity<ResponseDto<OrderMenuDetailInternalResponseDto>> getDetailOrderMenuById(
		@PathVariable(name = "menuId") Long menuId) {

		OrderMenuDetailInternalResponseDto dto = null;

		Menu menu = menuRepository.findByMenuIdAndDeletedFalse(menuId)
			.orElse(null);
		if (menu != null) {
			dto = OrderMenuDetailInternalResponseDto.builder()
				.menuId(menu.getMenuId())
				.name(menu.getName())
				.image(menu.getImage())
				.price(menu.getPrice())
				.build();
		}

		ResponseDto<OrderMenuDetailInternalResponseDto> responseDto = ResponseDto.<OrderMenuDetailInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("주문서 메뉴 정보")
			.data(dto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 메뉴 존재여부 검증 API
	 *
	 * @return boolean 메뉴 존재 여부
	 */
	@GetMapping("/menus/{menuId}/validate")
	public boolean validateMenuByMenuId(@PathVariable Long menuId) {
		return menuRepository.findById(menuId).isPresent();
	}
}
