package com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.request.list;

import java.util.Map;


import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Getter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class UserListGenderAndAgeStatisticInternalRequestDto {

	private Map<Long, Integer> userIds;

}
