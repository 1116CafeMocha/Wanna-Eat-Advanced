package com.waterdragon.wannaeat_be_payment_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.waterdragon.wannaeat_be_payment_service.client.dto.request.OrderListLockInternalRequestDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.request.OrderPaidCntEditListInternalRequestDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.OrderDetailInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.client.dto.response.OrderListLockInternalResponseDto;
import com.waterdragon.wannaeat_be_payment_service.dto.response.ResponseDto;

import jakarta.validation.Valid;

@FeignClient(name = "order-service")
public interface OrderServiceClient {

	/**
	 * orderId로 orderId, totalCnt, paidCnt 불러오기 메서드
	 * 
	 * @param orderId
	 * @return
	 */
	@GetMapping("/internal/orders/{orderId}")
	ResponseEntity<ResponseDto<OrderDetailInternalResponseDto>> getDetailOrderById(
		@PathVariable(name = "orderId") Long orderId);

	/**
	 * 비관적 쓰기 락 적용 orderIds에 해당하는 주문 정보들 가져오기
	 * 
	 * @param orderListLockInternalRequestDto
	 * @return
	 */
	@PostMapping("/internal/orders/lock")
	ResponseEntity<ResponseDto<OrderListLockInternalResponseDto>> getListLockOrderByIds(
		@Valid @RequestBody OrderListLockInternalRequestDto orderListLockInternalRequestDto);

	@PostMapping("/internal/orders/edit-paidcnt")
	boolean editOrderPaidCnt(
		@Valid @RequestBody OrderPaidCntEditListInternalRequestDto orderPaidCntEditListInternalRequestDto);

}
