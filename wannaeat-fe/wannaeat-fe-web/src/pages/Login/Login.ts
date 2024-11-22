import styled from "styled-components";
import theme from "@/styles/theme";

const LoginPageContainer = styled.div`
  display: flex;
  flex-direction: row;
  background: pink;
  height: 100vh;
`;

const LoginPageImgBackground = styled.img`
  width: 45vw;
  height: 80vh;
  position: fixed;
  bottom: 0;
  margin-left: 3rem;
  user-select: none;
  -webkit-user-drag: none;
`;
const LoginPageLogo = styled.img`
  grid-row: 3;
  width: 14rem;
  margin: 0 auto;
`;

const LoginPageTitle = styled.p`
  grid-row: 4;
  font-size: 3.75rem;
  font-weight: 900;
  color: ${theme.color.primary};
  margin: 0 auto;
`;

const KakaoLoginButton = styled.button`
  grid-row: 6;
  border: none;
  background: none;
  color: black;
  cursor: pointer;
  margin-bottom: 1rem;
  &:hover {
    transform: scale(1.05); /* 버튼 커지는 효과 */
    transition: transform 0.2s ease-in-out;
  }
`;

const KakaoLoginButtonImg = styled.img`
  width: 18rem;

  @media (min-width: 480px) {
    width: 25rem;
  }

  user-select: none;
  -webkit-user-drag: none;
`;

const GoogleLoginButton = styled.button`
  display: inline-grid; /* inline-grid로 변경 */
  grid-template-columns: repeat(3, 1fr);
  align-items: center;
  justify-content: center; /* 가운데 정렬 */
  margin: 0 auto;
  grid-row: 7;
  border: none;
  border-radius: 0.5rem;
  background: white;
  color: black;
  width: 18rem;
  height: 4rem;
  padding: 0 0.5rem;
  cursor: pointer;
  font-size: 40px;
  transition: background-color 0.3s ease, box-shadow 0.3s ease;

  /* CSS 우선순위 강화 */
  &:hover {
    background-color: #f5f5f5 !important; /* !important 사용하여 우선순위 증가 */
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
    transform: scale(1.05); /* 살짝 확대 효과 추가 */
  }

  @media (min-width: 480px) {
    width: 25rem;
    height: 4rem;
  }
`;

const GoogleLoginButtonImg = styled.img`
  width: 2.5rem;
  margin-left: 0.5rem;
  @media (min-width: 480px) {
    width: 2rem;
  }

  user-select: none;
  -webkit-user-drag: none;
`;

const LoginPageRightContainer = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 60vw;
  margin-top: 30vh;
`;

const GoogleLoginTitle = styled.p`
  margin-left: 1rem;
  font-size: 1.1rem;
  font-family: "Roboto", sans-serif;
  font-weight: 500;
  font-style: normal;
  white-space: nowrap;

  user-select: none;
  -webkit-user-drag: none;
`;

export const LogoStyled = styled.p<{ fontSize?: string }>`
  font-weight: 400;
  font-style: normal;

  font-size: ${(props) => props.fontSize || theme.fontSize.px27};

  span {
    color: black;
  }

  .highlight {
    font-family: "Pacifico", cursive;
    color: ${theme.color.primary};
    font-size: ${(props) => props.fontSize || theme.fontSize.px27};
  }

  font-family: "Pacifico", cursive;
  align-content: center;
`;

export {
  LoginPageContainer,
  LoginPageImgBackground,
  LoginPageLogo,
  LoginPageTitle,
  KakaoLoginButton,
  KakaoLoginButtonImg,
  GoogleLoginButton,
  GoogleLoginButtonImg,
  GoogleLoginTitle,
  LoginPageRightContainer,
};
