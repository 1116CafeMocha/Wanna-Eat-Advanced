package com.waterdragon.wannaeat_be_reservation_service.domain.reservation.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.waterdragon.wannaeat_be_reservation_service.domain.reservation.domain.ReservationParticipant;

public interface ReservationParticipantRepository extends JpaRepository<ReservationParticipant, Long> {

	Optional<ReservationParticipant> findByReservationParticipantId(Long id);
}
