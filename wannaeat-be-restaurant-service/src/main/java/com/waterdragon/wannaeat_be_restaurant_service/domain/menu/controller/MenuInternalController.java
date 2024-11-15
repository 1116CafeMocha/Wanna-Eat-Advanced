package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.controller;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.detail.MenuDetailNameInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.domain.Menu;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.dto.internal.detail.MenuDetailAllInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.repository.MenuRepository;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.repository.RestaurantRepository;
import com.waterdragon.wannaeat_be_restaurant_service.response.ResponseDto;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/internal")
public class MenuInternalController {

	private final MenuRepository menuRepository;
	private final RestaurantRepository restaurantRepository;

	@GetMapping("/menus/{menuId}")
	public ResponseEntity<ResponseDto<MenuDetailNameInternalResponseDto>> getMenuNameByMenuId(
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
}
