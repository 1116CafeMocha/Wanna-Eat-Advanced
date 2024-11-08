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
  return (
    <LoginPageContainer>
      <LoginPageLogo src={Logo} alt="로고" />
      <LoginPageTitle>머 물래?</LoginPageTitle>
      <KakaoLoginButton>
        <KakaoLoginButtonImg src={kakaoLoginButton} alt="카카오 로그인" />
      </KakaoLoginButton>
      <GoogleLoginButton>
        <GoogleLoginButtonImg src={googleLoginLogo} alt="구글 로그인" />
        <GoogleLoginTitle>구글 로그인</GoogleLoginTitle>
      </GoogleLoginButton>
    </LoginPageContainer>
  );
};

export default Login;
