import Logo from "@/assets/common/logo.svg";
import kakaoLoginButton from "@/assets/common/kakao_login_large_wide.png";
import googleLoginLogo from "@/assets/common/googleLoginLogo.svg";
import Man from "@/assets/common/Man.png";
import {
  LoginPageContainer,
  LoginPageLogo,
  LoginPageTitle,
  KakaoLoginButton,
  KakaoLoginButtonImg,
  GoogleLoginButton,
  GoogleLoginButtonImg,
  GoogleLoginTitle,
  LoginPageImgBackground,
  LoginPageRightContainer,
  LogoStyled,
} from "./Login";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { reissue, getMyInfo } from "@/api/user/user";
import { decodeJWT } from "@/utils/decode-token";
import { useDispatch } from "react-redux";
import { login } from "@/stores/loginSlice";
import {
  updateEmail,
  updateNickname,
  updateRestaurantName,
  updateSocialType,
} from "../../stores/userSlice";
import { getFcmToken } from "@/utils/firebaseCloudMessaging.ts";
import { giveFcmToken } from "@/api/alarm/alarm";
const Login: React.FC = () => {
  const dispatch = useDispatch();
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
      // 회원 정보 파악하기
      const fetchMyInfo = async () => {
        const result = await reissue();

        const accessToken: string = result.headers["authorization-wannaeat"];
        const decodedJWT = decodeJWT(accessToken);
        dispatch(updateEmail(decodedJWT.email));
        dispatch(updateSocialType(decodedJWT.socialType));
        if (decodedJWT.role === "CUSTOMER") {
          navigate("/customer");
        } else if (decodedJWT.role === "MANAGER") {
          dispatch(login());
          dispatch(updateNickname(decodedJWT.nickname));
          dispatch(updateRestaurantName(decodedJWT.restaurantName));
          localStorage.setItem("restaurantId", decodedJWT.restaurantId);
          const fcmToken = await getFcmToken();
          if (fcmToken) {
            await giveFcmToken(fcmToken);
          }

          navigate("/");
        } else {
          navigate("/sign-up");
        }
      };
      fetchMyInfo();
    };

    const url = new URL(window.location.href);
    const searchParams = url.searchParams;
    if (searchParams.has("redirectedFromSocialLogin")) {
      getLoginStatus();
    }
  }, []);

  const handleTestButton = async () => {
    const result = await getMyInfo();
    console.log(result);
  };
  return (
    <LoginPageContainer>
      <button onClick={handleTestButton}>test</button>
      <LoginPageImgBackground src={Man} />
      <LoginPageRightContainer>
        <LogoStyled fontSize={"6rem"}>
          <span className="highlight">W</span>anna
          <span className="highlight">E</span>at
        </LogoStyled>
        <KakaoLoginButton onClick={handleKakaoLoginButtonClick}>
          <KakaoLoginButtonImg src={kakaoLoginButton} alt="카카오 로그인" />
        </KakaoLoginButton>
        <GoogleLoginButton onClick={handleGoogleLoginButtonClick}>
          <GoogleLoginButtonImg src={googleLoginLogo} alt="구글 로그인" />
          <GoogleLoginTitle>구글 로그인</GoogleLoginTitle>
        </GoogleLoginButton>
      </LoginPageRightContainer>
    </LoginPageContainer>
  );
};

export default Login;
