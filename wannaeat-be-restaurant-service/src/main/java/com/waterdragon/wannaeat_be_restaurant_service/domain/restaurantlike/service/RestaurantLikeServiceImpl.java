package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.waterdragon.wannaeat_be_restaurant_service.client.UserServiceClient;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.domain.Restaurant;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.domain.RestaurantImage;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.exception.error.RestaurantNotFoundException;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.repository.RestaurantImageRepository;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.repository.RestaurantRepository;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.domain.RestaurantLike;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.dto.external.response.detail.UserLikeDetailResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.dto.external.response.list.UserLikeListResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.exception.error.LikeDuplicateException;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.exception.error.LikeNotFoundException;
import com.waterdragon.wannaeat_be_restaurant_service.domain.restaurantlike.repository.RestaurantLikeRepository;
import com.waterdragon.wannaeat_be_restaurant_service.global.exception.error.UserNotFoundException;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RestaurantLikeServiceImpl implements RestaurantLikeService {

	private final RestaurantRepository restaurantRepository;
	private final RestaurantLikeRepository restaurantLikeRepository;
	private final RestaurantImageRepository restaurantImageRepository;
	private final UserServiceClient userServiceClient;

	/**
	 * 찜 등록 메소드
	 *
	 * @param restaurantId 매장 id
	 */
	@Override
	@Transactional
	public void registerRestaurantLike(Long restaurantId, Long userId) {

		// 인증된 회원 객체
		if (!userServiceClient.validateUser(userId)) {
			throw new UserNotFoundException("존재하지 않는 사용자");
		}

		// 식당 존재여부 확인
		Restaurant restaurant = restaurantRepository.findByRestaurantId(restaurantId)
			.orElseThrow(() -> new RestaurantNotFoundException("해당 매장 찾을 수 없음. restaurantId : " + restaurantId));

		// 이미 찜한 매장
		restaurantLikeRepository.findByUserIdAndRestaurant(userId, restaurant)
			.ifPresent(like -> {
				throw new LikeDuplicateException("이미 매장 찜이 등록되어있습니다.");
			});

		// 찜 등록
		RestaurantLike restaurantLike = RestaurantLike.builder()
			.userId(userId)
			.restaurant(restaurant)
			.build();
		restaurantLikeRepository.save(restaurantLike);
	}

	/**
	 * 찜한 식당 목록 조회 메소드
	 * TODO: 추후 JPQL이나 QueryDSL로 성능 개선해볼 것
	 *
	 * @return UserLikeResponseDto 조회한 매장 목록 정보
	 */
	@Override
	public UserLikeListResponseDto getListUserLikeRestaurant(Long userId) {

		// 인증 회원 객체
		if (!userServiceClient.validateUser(userId)) {
			throw new UserNotFoundException("존재하지 않는 사용자");
		}

		List<UserLikeDetailResponseDto> userLikeDetailResponseDtos = new ArrayList<>();

		// restaurant_likes 테이블에서 해당 user의 찜 식당을 모두 찾음.
		List<RestaurantLike> restaurantLikes = restaurantLikeRepository.findByUserId(userId);
		for (RestaurantLike restaurantLike : restaurantLikes) {
			Restaurant restaurant = restaurantLike.getRestaurant();

			// 식당 이미지 최상단 1개만
			Optional<RestaurantImage> restaurantImageUrlOptional = restaurantImageRepository.findTopByRestaurantOrderByImageIdAsc(
				restaurant);
			String restaurantImageUrl = restaurantImageUrlOptional
				.map(RestaurantImage::getImageUrl)
				.orElse("");

			// 지금까지 내가 예약한 횟수 불러오기
			// int userReservationCnt = reservationRepository.countByUserAndRestaurant(user, restaurant);

			UserLikeDetailResponseDto dto = UserLikeDetailResponseDto.builder()
				.restaurantId(restaurant.getRestaurantId())
				.restaurantName(restaurant.getName())
				.restaurantDescription(restaurant.getDescription())
				.restaurantImageUrl(restaurantImageUrl)
				.userReservationCnt(1)
				.build();

			userLikeDetailResponseDtos.add(dto);
		}

		return UserLikeListResponseDto.builder()
			.userLikeDetailResponseDtos(userLikeDetailResponseDtos)
			.build();
	}

	/**
	 * 찜 삭제 메소드
	 *
	 * @param restaurantId 매장 id
	 */
	@Override
	@Transactional
	public void removeRestaurantLike(Long restaurantId, Long userId) {

		// 인증 회원 객체
		if (!userServiceClient.validateUser(userId)) {
			throw new UserNotFoundException("존재하지 않는 사용자");
		}
		// 식당 존재여부 확인
		Restaurant restaurant = restaurantRepository.findByRestaurantId(restaurantId)
			.orElseThrow(() -> new RestaurantNotFoundException("해당 매장 찾을 수 없음. restaurantId : " + restaurantId));

		// 이미 찜한 매장
		RestaurantLike restaurantLike = restaurantLikeRepository.findByUserIdAndRestaurant(userId, restaurant)
			.orElseThrow(() -> new LikeNotFoundException("해당 매장 찜 존재안함. restaurantId : " + restaurantId));

		// 찜 삭제
		restaurantLikeRepository.delete(restaurantLike);
	}
}
