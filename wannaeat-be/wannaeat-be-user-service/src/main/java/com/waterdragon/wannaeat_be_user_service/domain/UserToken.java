package com.waterdragon.wannaeat_be_user_service.domain;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "user_tokens")
@Getter
@Builder
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@AllArgsConstructor
public class UserToken {

	@Id
	@Column(name = "user_id", nullable = false)
	private Long userId;

	@Column(name = "refresh_token")
	private String refreshToken;

	@Column(name = "fcm_token")
	private String fcmToken;

	@OneToOne
	@JoinColumn(name = "user_id", referencedColumnName = "id", insertable = false, updatable = false)
	private User user;

	public void editRefreshToken(String refreshToken) {
		this.refreshToken = refreshToken;
	}

	public void editFcmToken(String fcmToken) {
		this.fcmToken = fcmToken;
	}

	public void removeTokens() {
		this.refreshToken = null;
		this.fcmToken = null;
	}

}