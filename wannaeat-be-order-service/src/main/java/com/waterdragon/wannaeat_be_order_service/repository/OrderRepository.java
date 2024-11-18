package com.waterdragon.wannaeat_be_order_service.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.waterdragon.wannaeat_be_order_service.domain.Order;

import jakarta.persistence.LockModeType;

public interface OrderRepository extends JpaRepository<Order, Long> {

	Optional<Order> findByOrderId(Long orderId);

	List<Order> findAllByReservationId(Long reservationId);

	Optional<List<Order>> findByReservationIdIn(List<Long> reservationIds);

	// 여러 주문에 대해 비관적 락(PESSIMISTIC_WRITE)을 걸기 위한 메소드
	@Lock(LockModeType.PESSIMISTIC_WRITE)
	@Query("SELECT o FROM Order o WHERE o.orderId IN :orderIds")
	List<Order> findByOrderIdsWithLock(@Param("orderIds") List<Long> orderIds);

	Optional<Order> findByReservationIdAndReservationParticipantIdAndMenuId(
		Long reservationId,
		Long reservationParticipantId,
		Long menuId
	);

	Optional<List<Order>> findByReservationId(Long reservationId);

	@Query("SELECT o FROM Order o WHERE o.reservationId = :reservationId AND o.totalCnt > o.paidCnt")
	List<Order> findIncompleteOrdersByReservation(@Param("reservationId") Long reservationId);
}
