package com.waterdragon.wannaeat_be_user_service.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.waterdragon.wannaeat_be_user_service.domain.User;
import com.waterdragon.wannaeat_be_user_service.domain.enums.SocialType;

public interface UserRepository extends JpaRepository<User, Long> {

	Optional<User> findByUserId(Long userId);

	Optional<User> findByUserIdAndDeletedFalse(Long id);

	Optional<User> findByEmail(String email);

	Optional<User> findByEmailAndSocialType(String email, SocialType socialType);

	Optional<User> findByNickname(String nickname);

	Optional<User> findByPhoneAndSocialTypeAndDeletedFalse(String phone, SocialType socialType);

	List<User> findByUserIdIn(List<Long> userIds);

}
