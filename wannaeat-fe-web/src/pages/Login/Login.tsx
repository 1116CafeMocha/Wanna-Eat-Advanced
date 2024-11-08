import Logo from "@/assets/common/logo.svg";
import kakaoLoginButton from "@/assets/common/kakao_login_large_wide.png";
import googleLoginLogo from "@/assets/common/googleLoginLogo.svg";
import {
  LoginPageContainer,
  LoginPageLogo,
  LoginPageTitle,
  KakaoLoginButton,
  KakaoLoginButtonImg,
  GoogleLoginButton,
  GoogleLoginButtonImg,
  GoogleLoginTitle,
} from "./Login";

const Login: React.FC = () => {
  const kakaoLink = import.meta.env.VITE_KAKAO_LOGIN_URL;
  const googleLink = import.meta.env.VITE_GOOGLE_LOGIN_URL;

  const handleKakaoLoginButtonClick = () => {
    window.location.replace(kakaoLink);
  };

  const handleGoogleLoginButtonClick = () => {
    window.location.replace(googleLink);
  };
  return (
    <LoginPageContainer>
      <LoginPageLogo src={Logo} alt="로고" />
      <LoginPageTitle>머 물래?</LoginPageTitle>
      <KakaoLoginButton onClick={handleKakaoLoginButtonClick}>
        <KakaoLoginButtonImg src={kakaoLoginButton} alt="카카오 로그인" />
      </KakaoLoginButton>
      <GoogleLoginButton onClick={handleGoogleLoginButtonClick}>
        <GoogleLoginButtonImg src={googleLoginLogo} alt="구글 로그인" />
        <GoogleLoginTitle>구글 로그인</GoogleLoginTitle>
      </GoogleLoginButton>
    </LoginPageContainer>
  );
};

export default Login;
