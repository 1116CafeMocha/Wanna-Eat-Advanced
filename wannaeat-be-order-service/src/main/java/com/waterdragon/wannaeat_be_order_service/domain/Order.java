package com.waterdragon.wannaeat_be_order_service.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
@Builder
@Table(name = "orders")
public class Order {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "order_id")
	private Long orderId;

	@Column(name = "reservation_id", nullable = false)
	private Long reservationId;

	@Column(name = "menu_id", nullable = false)
	private Long menuId;

	@Column(name = "reservation_participant_id", nullable = false)
	private Long reservationParticipantId;

	@Column(name = "prepare_request_cnt", nullable = false)
	private int prepareRequestCnt;

	@Column(name = "served_cnt", nullable = false)
	private int servedCnt;

	@Column(name = "total_cnt", nullable = false)
	private int totalCnt;

	@Column(name = "paid_cnt", nullable = false)
	private int paidCnt;

	public void updatePaidCnt(int paidMenuCnt) {
		this.paidCnt += paidMenuCnt;
	}

	public void updateTotalCnt(int orderedMenuCnt) {
		this.totalCnt += orderedMenuCnt;
	}

	public void plusServedCnt() {
		this.servedCnt += 1;
	}
}
