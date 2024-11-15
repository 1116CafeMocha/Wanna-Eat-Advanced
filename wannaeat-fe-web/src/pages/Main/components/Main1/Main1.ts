import styled from "styled-components";
import theme from "@/styles/theme";

export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${theme.color.accent};
  height: 100vh;
`;

export const MainTitleStyled = styled.span`
  font-size: 5rem;
  font-family: "Freesentation-6SemiBold";
`;
export const MainTitleBanner = styled.div`
  margin: 4% 13% 0 0;
  padding: 4% 13% 0 12%;
`;

export const MenuItemContainer = styled.div`
  align-content: center;
  text-align: center;
  height: 40vh;
  width: 85%;
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  padding: 0 5vw;
  align-self: center;

  /* MenuItem에 애니메이션 추가 */
  & > div {
    animation: slideUp 0.5s ease-in-out forwards;
    opacity: 0;
    transform: translateY(20px); /* 시작 위치를 아래로 설정 */
  }

  /* 각 MenuItem에 순차적으로 지연 시간 설정 */
  & > div:nth-child(1) {
    animation-delay: 0s;
  }
  & > div:nth-child(2) {
    animation-delay: 0.1s;
  }
  & > div:nth-child(3) {
    animation-delay: 0.2s;
  }
  & > div:nth-child(4) {
    animation-delay: 0.3s;
  }
  & > div:nth-child(5) {
    animation-delay: 0.4s;
  }

  @keyframes slideUp {
    0% {
      opacity: 0;
      transform: translateY(20px); /* 아래에서 시작 */
    }
    100% {
      opacity: 1;
      transform: translateY(0); /* 제자리 */
    }
  }
`;

export const ArrowButton = styled.img`
  width: 50px;
  height: 50px;
  cursor: pointer;
`;

export const ArrowContainer = styled.div`
  display: flex;
  justify-content: center;
  animation: arrowMove 2s ease-in-out infinite; /* 2초 동안 애니메이션 반복 */

  @keyframes arrowMove {
    0% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px); /* 위로 10px 이동 */
    }
    100% {
      transform: translateY(0); /* 원래 위치로 돌아옴 */
    }
  }
`;
