package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.dto.external.request.register;

import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class QrGenerateRequestDto {

	@NotNull(message = "식당 아이디가 없습니다.")
	Long restaurantId;

}
