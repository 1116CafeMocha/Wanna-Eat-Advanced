package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.controller;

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

import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response.RestaurantDetailDepositNameInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response.RestaurantMerchantIdDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.menu.service.MenuService;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.domain.Restaurant;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.domain.RestaurantStructure;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.domain.Table;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.detail.RestaurantDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.detail.RestaurantDetailQrInfoInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.detail.RestaurantDetailUserIdInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.request.detail.RestaurantDetailTimeInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.request.list.RestaurantListMenuNameImageInternalRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.response.detail.RestaurantDetailIdNameImageInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.response.detail.RestaurantDetailIdNameInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.response.list.RestaurantListMenuNameImageInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.response.list.RestaurantListTableNumberInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.repository.RestaurantRepository;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.repository.RestaurantStructureRepository;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.service.RestaurantService;
import com.waterdragon.wannaeat_be_restaurant_service.response.ResponseDto;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/internal")
public class RestaurantInternalController {

	private final RestaurantService restaurantService;
	private final MenuService menuService;
	private final RestaurantRepository restaurantRepository;
	private final RestaurantStructureRepository restaurantStructureRepository;

	/**
	 * 사용자 매장 id 조회 API
	 *
	 * @return RestaurantDetailIdInternalResponseDto 매장 id
	 */
	@GetMapping("/users/{userId}/restaurant")
	public ResponseEntity<ResponseDto<RestaurantDetailIdNameInternalResponseDto>> getRestaurantIdByUserId(
		@PathVariable Long userId) {
		Restaurant restaurant = restaurantRepository.findByUserId(userId).orElse(null);
		Long restaurantId = (restaurant != null) ? restaurant.getRestaurantId() : null;
		String restaurantName = (restaurant != null) ? restaurant.getName() : null;

		RestaurantDetailIdNameInternalResponseDto restaurantDetailIdNameInternalResponseDto = RestaurantDetailIdNameInternalResponseDto.builder()
			.restaurantId(restaurantId)
			.restaurantName(restaurantName)
			.build();

		ResponseDto<RestaurantDetailIdNameInternalResponseDto> responseDto = ResponseDto.<RestaurantDetailIdNameInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("유저 닉네임 정보")
			.data(restaurantDetailIdNameInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 사용자 매장 영업 시간 조회 API
	 *
	 * @return RestaurantDetailTimeInternalResponseDto 매장 영업시간 정보
	 */
	@GetMapping("/restaurants/{restaurantId}/time")
	ResponseEntity<ResponseDto<RestaurantDetailTimeInternalResponseDto>> getRestaurantDetailTimeByRestaurantId(
		@PathVariable Long restaurantId) {

		ResponseDto<RestaurantDetailTimeInternalResponseDto> responseDto = ResponseDto.<RestaurantDetailTimeInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("유저 매장 영업 시간 정보")
			.data(restaurantService.getRestaurantDetailTimeByRestaurantId(restaurantId))
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 사용자 매장 보유 여부 검증 API
	 *
	 * @return boolean 해당 사용자의 매장 보유 여부
	 */
	@GetMapping("/restaurants/users/{userId}/validate")
	public boolean validateRestaurantByUserId(@PathVariable Long userId) {
		return restaurantRepository.findByUserId(userId).isPresent();
	}

	/**
	 * 매장 존재여부 검증 API
	 *
	 * @return boolean 매장 존재 여부
	 */
	@GetMapping("/restaurants/{restaurantId}/validate")
	public boolean validateRestaurantByRestaurantId(@PathVariable Long restaurantId) {
		return restaurantRepository.findByRestaurantId(restaurantId).isPresent();
	}

	/**
	 * 매장 구조도 존재여부 검증 API
	 *
	 * @return boolean 해당 매장 구조도 존재 여부
	 */
	@GetMapping("/restaurants-structure/restaurants/{restaurantId}/validate")
	public boolean validateRestaurantStructureByRestaurantId(@PathVariable Long restaurantId) {
		return restaurantStructureRepository.findByRestaurantId(restaurantId).isPresent();
	}

	/**
	 * 매장명 조회 API
	 *
	 * @return RestaurantDetailIdInternalResponseDto 매장명
	 */
	@GetMapping("/restaurants/{restaurantId}/name")
	public ResponseEntity<ResponseDto<RestaurantDetailIdNameInternalResponseDto>> getRestaurantNameByRestaurantId(
		@PathVariable Long restaurantId) {
		Restaurant restaurant = restaurantRepository.findByRestaurantId(restaurantId).orElse(null);
		String restaurantName = (restaurant != null) ? restaurant.getName() : null;

		RestaurantDetailIdNameInternalResponseDto restaurantDetailIdNameInternalResponseDto = RestaurantDetailIdNameInternalResponseDto.builder()
			.userId(restaurant.getUserId())
			.restaurantId(restaurantId)
			.restaurantName(restaurantName)
			.build();

		ResponseDto<RestaurantDetailIdNameInternalResponseDto> responseDto = ResponseDto.<RestaurantDetailIdNameInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("매장명 정보")
			.data(restaurantDetailIdNameInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 매장명, 대표 이미지 조회 API
	 *
	 * @return restaurantDetailIdNameImageInternalResponseDto 매장명, 대표 이미지
	 */
	@GetMapping("/restaurants/{restaurantId}/image")
	public ResponseEntity<ResponseDto<RestaurantDetailIdNameImageInternalResponseDto>> getRestaurantNameAndImageByRestaurantId(
		@PathVariable Long restaurantId) {
		Restaurant restaurant = restaurantRepository.findByRestaurantId(restaurantId).orElse(null);
		String restaurantName = (restaurant != null) ? restaurant.getName() : null;
		String image = (restaurant != null) ?
			(!restaurant.getImages().isEmpty() ? restaurant.getImages().get(0).getImageUrl() : null) : null;

		RestaurantDetailIdNameImageInternalResponseDto restaurantDetailIdNameImageInternalResponseDto = RestaurantDetailIdNameImageInternalResponseDto.builder()
			.restaurantId(restaurantId)
			.restaurantName(restaurantName)
			.categoryName(restaurant.getCategory().getCategoryName())
			.image(image)
			.build();

		ResponseDto<RestaurantDetailIdNameImageInternalResponseDto> responseDto = ResponseDto.<RestaurantDetailIdNameImageInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("매장명, 대표 이미지 정보")
			.data(restaurantDetailIdNameImageInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 매장 테이블 목록 조회 API
	 *
	 * @return RestaurantListTableNumberInternalResponseDto 매장 테이블 목록
	 */
	@GetMapping("/restaurants-structure/{restaurantId}/table")
	public ResponseEntity<ResponseDto<RestaurantListTableNumberInternalResponseDto>> getListRestaurantTableNumberByRestaurantId(
		@PathVariable Long restaurantId) {
		RestaurantStructure restaurantStructure = restaurantStructureRepository.findByRestaurantId(restaurantId)
			.orElse(null);
		List<Integer> tableNumbers = null;
		if (!restaurantStructure.getTables().isEmpty()) {
			tableNumbers = new ArrayList<>(restaurantStructure.getTables().stream()
				.map(Table::getTableId)  // 각 Table 객체에서 tableId 추출
				.toList());
		}

		RestaurantListTableNumberInternalResponseDto restaurantListTableNumberInternalResponseDto = RestaurantListTableNumberInternalResponseDto.builder()
			.tableNumbers(tableNumbers)
			.build();

		ResponseDto<RestaurantListTableNumberInternalResponseDto> responseDto = ResponseDto.<RestaurantListTableNumberInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("매장 테이블 번호 목록 정보")
			.data(restaurantListTableNumberInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 메뉴명, 이미지 정보 조회 API
	 * @param restaurantListMenuNameImageInternalRequestDto 메뉴 id 목록
	 * @return 메뉴명, 이미지 정보 목록
	 */
	@PostMapping("/restaurants/alarms/menus")
	public ResponseEntity<ResponseDto<RestaurantListMenuNameImageInternalResponseDto>> getListMenuNameImageByMenuId(
		@RequestBody RestaurantListMenuNameImageInternalRequestDto restaurantListMenuNameImageInternalRequestDto) {

		RestaurantListMenuNameImageInternalResponseDto restaurantListMenuNameImageInternalResponseDto = menuService.getListMenuNameImageByMenuId(
			restaurantListMenuNameImageInternalRequestDto.getMenus());

		ResponseDto<RestaurantListMenuNameImageInternalResponseDto> responseDto = ResponseDto.<RestaurantListMenuNameImageInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("메뉴명, 이미지 정보")
			.data(restaurantListMenuNameImageInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 매장 사장 아이디 조회 API
	 * @param restaurantId
	 * @return
	 */
	@GetMapping("/restaurants/{restaurantId}/user")
	public ResponseEntity<ResponseDto<RestaurantDetailUserIdInternalResponseDto>> getUserIdByRestaurantId(
		@PathVariable Long restaurantId) {

		Optional<Restaurant> restaurant = restaurantRepository.findByRestaurantId(restaurantId);
		Long userId = null;
		if (restaurant.isPresent()) {
			userId = restaurant.get().getUserId();
		}

		ResponseDto<RestaurantDetailUserIdInternalResponseDto> responseDto = ResponseDto.<RestaurantDetailUserIdInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("사장 아이디 정보")
			.data(RestaurantDetailUserIdInternalResponseDto.builder()
				.userId(userId)
				.build())
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 식당 id로 보증금, 식당 이름 가져오기 메서드
	 *
	 * @param restaurantId
	 * @return
	 */
	@GetMapping("/restaurants/{restaurantId}/deposit-name")
	ResponseEntity<ResponseDto<RestaurantDetailDepositNameInternalResponseDto>> getDetailDepositNameById(
		@PathVariable(name = "restaurantId") Long restaurantId) {

		Restaurant restaurant = restaurantRepository.findByRestaurantId(restaurantId).orElse(null);
		RestaurantDetailDepositNameInternalResponseDto restaurantDetailDepositNameInternalResponseDto = null;

		if (restaurant != null) {
			restaurantDetailDepositNameInternalResponseDto = RestaurantDetailDepositNameInternalResponseDto.builder()
				.restaurantId(restaurant.getRestaurantId())
				.depositPerMember(restaurant.getDepositPerMember())
				.restaurantName(restaurant.getName())
				.build();
		}

		ResponseDto<RestaurantDetailDepositNameInternalResponseDto> responseDto = ResponseDto.<RestaurantDetailDepositNameInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("식당 보증금, 이름 정보")
			.data(restaurantDetailDepositNameInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 식당 id로 비관적 쓰기 락을 적용한 식당 가져오기 메서드
	 *
	 * @param restaurantId
	 * @return
	 */
	@GetMapping("/internal/restaurants/{restaurantId}/lock")
	ResponseEntity<ResponseDto<RestaurantDetailInternalResponseDto>> getRestaurantDetailByIdWithLock(
		@PathVariable(name = "restaurantId") Long restaurantId) {

		RestaurantDetailInternalResponseDto restaurantDetailInternalResponseDto =
			restaurantService.getRestaurantDetailByIdWithLock(restaurantId);

		ResponseDto<RestaurantDetailInternalResponseDto> responseDto = ResponseDto.<RestaurantDetailInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("식당 상세 정보 (비관적 쓰기 락 적용)")
			.data(restaurantDetailInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

	/**
	 * 식당 id로 merchantId 가져오기 API
	 *
	 * @param restaurantId
	 * @return
	 */
	@GetMapping("/restaurants/{restaurantId}/merchant-id")
	ResponseEntity<ResponseDto<RestaurantMerchantIdDetailInternalResponseDto>> getDetailRestaurantMerchantIdById(
		@PathVariable(name = "restaurantId") Long restaurantId) {

		RestaurantMerchantIdDetailInternalResponseDto dto = null;

		Restaurant restaurant = restaurantRepository.findByRestaurantId(restaurantId)
			.orElse(null);
		if (restaurant != null) {
			dto = RestaurantMerchantIdDetailInternalResponseDto.builder()
				.restaurantId(restaurant.getRestaurantId())
				.merchantId(restaurant.getMerchantId())
				.depositPerMember(restaurant.getDepositPerMember())
				.build();
		}

		ResponseDto<RestaurantMerchantIdDetailInternalResponseDto> responseDto = ResponseDto.<RestaurantMerchantIdDetailInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("해당 식당 merchantId 정보")
			.data(dto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);

	}

	/**
	 * 매장 id로 영업 정보를 받아오는 API
	 * @param restaurantId 매장 id
	 * @return 매장 영업 정보
	 */
	@GetMapping("/restaurants/{restaurantId}/qr")
	ResponseEntity<ResponseDto<RestaurantDetailQrInfoInternalResponseDto>> getRestaurantQrInfoByRestaurantId(
		@PathVariable(name = "restaurantId") Long restaurantId){
		RestaurantDetailQrInfoInternalResponseDto restaurantDetailQrInfoInternalResponseDto = restaurantService.getRestaurantQrInfo(restaurantId);

		ResponseDto<RestaurantDetailQrInfoInternalResponseDto> responseDto = ResponseDto.<RestaurantDetailQrInfoInternalResponseDto>builder()
			.status(HttpStatus.OK.value())
			.message("매장 영업 정보")
			.data(restaurantDetailQrInfoInternalResponseDto)
			.build();

		return new ResponseEntity<>(responseDto, HttpStatus.OK);
	}

}