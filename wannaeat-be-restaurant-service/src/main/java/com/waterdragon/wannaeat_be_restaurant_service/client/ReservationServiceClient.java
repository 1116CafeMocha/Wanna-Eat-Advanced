package com.waterdragon.wannaeat_be_restaurant_service.client;

import java.util.List;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.request.ReservedTableSearchInternalRequestDto;
import com.waterdragon.wannaeat_be_restaurant_service.client.dto.internal.response.ReservationTableDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_restaurant_service.response.ResponseDto;

@FeignClient(name = "reservation-service")
public interface ReservationServiceClient {

	@PostMapping("/internal/reservations-table/search")
	ResponseEntity<ResponseDto<List<ReservationTableDetailInternalResponseDto>>> getReservationTablesByFilter(
		@RequestBody
		ReservedTableSearchInternalRequestDto reservedTableSearchInternalRequestDto);

}
