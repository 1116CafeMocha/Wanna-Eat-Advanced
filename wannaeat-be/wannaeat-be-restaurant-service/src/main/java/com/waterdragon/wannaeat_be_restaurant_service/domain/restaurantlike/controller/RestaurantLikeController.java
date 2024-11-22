package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.dto.external.response.list.UserLikeListResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.service.RestaurantLikeService;
import com.waterdragon.wannaeat_be_restaurant_service.response.ResponseDto;

import io.swagger.v3.oas.annotations.Operation;
import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
public class RestaurantLikeController {

	private final RestaurantLikeService restaurantLikeService;

	/**
	 * 매장 찜 등록  API
	 *
	 * @param restaurantId 매장 id
	 * @return void
	 */
	@Operation(summary = "매장 찜 등록 API")
	@PostMapping("/restaurants/{restaurantId}/like")
	ResponseEntity<ResponseDto<Void>> registerRestaurantLike(
		@PathVariable(name = "restaurantId") Long restaurantId, @RequestHeader(name = "userId") Long userId) {

		restaurantLikeService.registerRestaurantLike(restaurantId, userId);
		ResponseDto<Void> responseDto = ResponseDto.<Void>builder()
			.status(HttpStatus.CREATED.value())
			.message("매장 찜이 성공적으로 등록되었습니다.")
			.data(null)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.CREATED);

	}

	/**
	 * 내가 찜한 매장 목록 조회 API
	 *
	 * @return UserLikeListResponseDto 찜 매장 목록
	 */
	@Operation(summary = "내가 찜한 매장 목록 조회 API")
	@GetMapping("/restaurants/like")
	ResponseEntity<ResponseDto<UserLikeListResponseDto>> getListUserLikeRestaurant(
		@RequestHeader(name = "userId") Long userId) {

		UserLikeListResponseDto userLikeListResponseDto = restaurantLikeService.getListUserLikeRestaurant(userId);
		ResponseDto<UserLikeListResponseDto> responseDto = ResponseDto.<UserLikeListResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("찜한 매장 목록이 성공적으로 조회되었습니다.")
			.data(userLikeListResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);

	}

	/**
	 * 매장 찜 삭제 API
	 *
	 * @param restaurantId 매장 id
	 * @return void 매장 삭제 결과
	 */
	@Operation(summary = "매장 찜 삭제 API")
	@DeleteMapping("/restaurants/{restaurantId}/like")
	ResponseEntity<ResponseDto<Void>> removeRestaurantLike(
		@PathVariable(name = "restaurantId") Long restaurantId, @RequestHeader(name = "userId") Long userId) {

		restaurantLikeService.removeRestaurantLike(restaurantId, userId);
		ResponseDto<Void> responseDto = ResponseDto.<Void>builder()
			.status(HttpStatus.OK.value())
			.message("매장 찜이 성공적으로 삭제되었습니다.")
			.data(null)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);

	}

}
