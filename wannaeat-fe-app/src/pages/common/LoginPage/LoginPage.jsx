import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  getSsafyPayAccount,
  createSsafyPayAccount,
} from 'api/common/ssafyPay/user.js';
import {
  createAccount,
  getMyAccountList,
} from 'api/common/ssafyPay/account.js';
import useCommonStore, { ROLE } from '../../../stores/common/useCommonStore';
import Logo from '../../../assets/icons/header/logo-picture.svg';
import kakaoLoginButton from '../../../assets/common/kakao_login_large_wide.png';
import googleLoginLogo from '../../../assets/common/googleLoginLogo.svg';
import {
  LoginPageContainer,
  LoginPageLogo,
  LoginPageTitle,
  KakaoLoginButton,
  KakaoLoginButtonImg,
  GoogleLoginButton,
  GoogleLoginButtonImg,
  GoogleLoginTitle,
} from './LoginPage';
import Loading from '../../../component/common/loading/Loading.js';

const LoginPage = () => {
  const [isLoading, setIsLoading] = useState(false); // 로딩 상태
  const kakaoLink = process.env.REACT_APP_KAKAO_LOGIN_URL;
  const googleLink = process.env.REACT_APP_GOOGLE_LOGIN_URL;

  const handleKakaoLoginButtonClick = () => {
    setIsLoading(true); // 로딩 시작
    window.location.replace(kakaoLink);
  };

  const handleGoogleLoginButtonClick = () => {
    setIsLoading(true); // 로딩 시작
    window.location.replace(googleLink);
  };

  return isLoading ? (
    <Loading type="login" />
  ) : (
    <LoginPageContainer>
      <LoginPageLogo src={Logo} />
      <LoginPageTitle>머 물래?</LoginPageTitle>
      <KakaoLoginButton onClick={handleKakaoLoginButtonClick}>
        <KakaoLoginButtonImg src={kakaoLoginButton} />
      </KakaoLoginButton>
      <GoogleLoginButton onClick={handleGoogleLoginButtonClick}>
        <GoogleLoginButtonImg src={googleLoginLogo} />
        <GoogleLoginTitle>구글 로그인</GoogleLoginTitle>
      </GoogleLoginButton>
    </LoginPageContainer>
  );
};

export default LoginPage;
