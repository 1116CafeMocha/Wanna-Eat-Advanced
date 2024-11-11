package com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.response.list;

import java.util.List;

import com.waterdragon.wannaeat_be_reservation_service.client.dto.internal.list.RestaurantListInternalResponseDto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Getter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class RestaurantListTableNumberInternalResponseDto extends RestaurantListInternalResponseDto {

	private List<Integer> tableNumbers;

}
