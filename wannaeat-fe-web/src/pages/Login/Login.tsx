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
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { reissue } from "@/api/user/user";
import { decodeJWT } from "@/utils/decode-token";
const Login: React.FC = () => {
  const kakaoLink = import.meta.env.VITE_KAKAO_LOGIN_URL;
  const googleLink = import.meta.env.VITE_GOOGLE_LOGIN_URL;
  const navigate = useNavigate();
  const handleKakaoLoginButtonClick = () => {
    window.location.replace(kakaoLink);
  };

  const handleGoogleLoginButtonClick = () => {
    window.location.replace(googleLink);
  };

  useEffect(() => {
    const getLoginStatus = async () => {
      console.log("hi");

      // 회원 정보 파악하기
      const fetchMyInfo = async () => {
        const result = await reissue();
        const accessToken = result.headers["authorization-wannaeat"];
        const decodedJWT = decodeJWT(accessToken);

        console.log("decodedJWT", decodedJWT);
        if (decodedJWT.role === "CUSTOMER") {
          console.log("손님입니다.");
          navigate("/customer");
        } else if (decodedJWT.role === "MANAGER") {
          console.log("사업자입니다.");
          navigate("/");
        } else {
          navigate("/sign-up");
        }
        // role 파악하기
      };
      fetchMyInfo();
    };

    const url = new URL(window.location.href);
    const searchParams = url.searchParams;
    if (searchParams.has("redirectedFromSocialLogin")) {
      getLoginStatus();
    }
  }, []);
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
