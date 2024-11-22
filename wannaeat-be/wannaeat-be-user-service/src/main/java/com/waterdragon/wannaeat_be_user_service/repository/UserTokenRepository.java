package com.waterdragon.wannaeat_be_user_service.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.waterdragon.wannaeat_be_user_service.domain.UserToken;

public interface UserTokenRepository extends JpaRepository<UserToken, Long> {

	Optional<UserToken> findByRefreshToken(String refreshToken);
}
