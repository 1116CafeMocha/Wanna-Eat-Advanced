package com.waterdragon.wannaeat_be_user_service.domain;

import com.waterdragon.wannaeat_be_user_service.domain.enums.Gender;
import com.waterdragon.wannaeat_be_user_service.domain.enums.Role;
import com.waterdragon.wannaeat_be_user_service.domain.enums.SocialType;
import com.waterdragon.wannaeat_be_user_service.dto.external.request.UserNicknameEditRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.external.request.UserPaymentPasswordEditRequestDto;
import com.waterdragon.wannaeat_be_user_service.dto.external.request.UserSignupRequestDto;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToOne;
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
@Table(name = "users")
public class User {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "user_id")
	private Long userId;

	@Column(name = "email", nullable = false)
	private String email;

	@Column(name = "nickname")
	private String nickname;

	@Column(name = "phone")
	private String phone;

	@Column(name = "payment_password")
	private String paymentPassword;

	@Enumerated(EnumType.STRING)
	@Column(name = "role", nullable = false)
	private Role role;

	@Enumerated(EnumType.STRING)
	@Column(name = "social_type", nullable = false)
	private SocialType socialType;

	@Enumerated(EnumType.STRING)
	@Column(name = "gender")
	private Gender gender;

	@Column(name = "birth_year")
	private Integer birthYear;

	@Column(name = "deleted", nullable = false)
	private boolean deleted = Boolean.FALSE;

	@OneToOne(mappedBy = "user")
	private UserToken userToken;

	public void editUser(UserSignupRequestDto userSignupRequestDto) {
		this.nickname = userSignupRequestDto.getNickname();
		this.phone = userSignupRequestDto.getPhone();
		this.role = userSignupRequestDto.getRole();
		this.gender = userSignupRequestDto.getGender();
		this.birthYear = userSignupRequestDto.getBirthYear();
	}

	public void editNickname(UserNicknameEditRequestDto userEditRequestDto) {
		this.nickname = userEditRequestDto.getNickname();
	}

	public void editPaymentPassword(UserPaymentPasswordEditRequestDto userPaymentPasswordEditRequestDto) {
		this.paymentPassword = userPaymentPasswordEditRequestDto.getPaymentPassword();
	}
}
