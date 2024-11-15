package com.waterdragon.wannaeat_be_order_service.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.waterdragon.wannaeat_be_order_service.domain.Order;

public interface OrderRepository extends JpaRepository<Order, Long> {

	Optional<Order> findByOrderId(Long orderId);

	List<Order> findAllByReservationId(Long reservationId);

	Optional<List<Order>> findByReservationIdIn(List<Long> reservationIds);

}
