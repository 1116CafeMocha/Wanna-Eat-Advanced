package com.waterdragon.wannaeat_be_restaurant_service.domain.restaurant.dto.internal.detail;

import java.time.LocalTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantDetailInternalResponseDto {

	private Long restaurantId;
	private Long userId;
	private Long restaurantCategoryId;
	private String businessNumber;
	private String ownerName;
	private String name;
	private String address;
	private String phone;
	private LocalTime openTime;
	private LocalTime closeTime;
	private LocalTime breakStartTime;
	private LocalTime breakEndTime;
	private int maxReservationTime;
	private int minMemberCount;
	private int maxMemberCount;
	private int depositPerMember;
	private String description;
	private double latitude;
	private double longitude;
	private Long merchantId;
}
