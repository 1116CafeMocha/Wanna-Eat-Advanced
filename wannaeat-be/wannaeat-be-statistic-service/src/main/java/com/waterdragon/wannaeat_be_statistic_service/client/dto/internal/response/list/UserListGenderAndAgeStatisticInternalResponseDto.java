package com.waterdragon.wannaeat_be_statistic_service.client.dto.internal.response.list;

import java.util.Map;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.experimental.SuperBuilder;

@Getter
@SuperBuilder
@NoArgsConstructor
@AllArgsConstructor
public class UserListGenderAndAgeStatisticInternalResponseDto {

	private Map<String, Integer> genderStatistics;
	private Map<Integer, Integer> ageStatistics;

}
