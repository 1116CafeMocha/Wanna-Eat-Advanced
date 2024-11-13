package com.waterdragon.wannaeat_be_restaurant_service.domain.menu.controller;

import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.detail.MenuDetailNameInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.domain.Menu;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.repository.MenuRepository;
import com.waterdragon.wannaeat_be_restaurant_service.response.ResponseDto;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/internal")
public class MenuInternalController {

	private final MenuRepository menuRepository;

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
}
