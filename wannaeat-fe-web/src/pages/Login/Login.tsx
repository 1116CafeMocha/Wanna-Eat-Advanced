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
import { updateEmail } from "../../stores/userSlice";
const Login: React.FC = () => {
  const dispatch = useDispatch();
  const kakaoLink = import.meta.env.VITE_KAKAO_LOGIN_URL;
  const googleLink = import.meta.env.VITE_GOOGLE_LOGIN_URL;
  console.log(import.meta.env.VITE_KAKAO_LOGIN_URL);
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
        console.log("reissue start");
        const result = await reissue();
        console.log(result);

        const accessToken: string = result.headers["authorization-wannaeat"];
        console.log("accessToken:" + accessToken);
        const decodedJWT = decodeJWT(accessToken);

        dispatch(updateEmail(decodedJWT.email));
        console.log("decodedJWT", decodedJWT);
        if (decodedJWT.role === "CUSTOMER") {
          console.log("손님입니다.");
          navigate("/customer");
        } else if (decodedJWT.role === "MANAGER") {
          console.log("사업자입니다.");
          dispatch(login());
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
