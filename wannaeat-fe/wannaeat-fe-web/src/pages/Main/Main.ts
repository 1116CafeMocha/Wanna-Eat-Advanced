import styled, { keyframes, css } from "styled-components";

interface MultiPageContainerProps {
  pageIndex: number;
}

export const MultiPageContainer = styled.div<MultiPageContainerProps>`
  transition: transform 0.6s ease; // 전환 효과
  transform: ${({ pageIndex }) =>
    `translateY(-${pageIndex * 100}vh)`}; // 각 페이지를 화면 크기 기준으로 이동
`;

export const ContainerWrapper = styled.div`
  overflow: hidden;
  height: 100vh;
`;

export const MainTitleStyled = styled.span`
  font-size: 5rem;
  font-family: "Freesentation-6SemiBold";
`;
export const MainTitleBanner = styled.div`
  margin: 3% 10% 0 0;
  padding: 6% 10% 0 15%;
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
`;

export const ArrowButton = styled.img`
  width: 50px;
  height: 50px;
`;

export const ArrowContainer = styled.div`
  display: flex;
  justify-content: center;
`;

export const DotContainer = styled.div`
  position: absolute;
  top: 50%;
  right: 2rem;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transform: translateY(-50%);
`;

// 애니메이션 정의
const pulseOnce = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.4);
  }
  100% {
    transform: scale(1);
  }
`;

interface DotProps {
  isActive: boolean;
  shouldAnimate: boolean;
}

export const Dot = styled.div<DotProps>`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: ${({ isActive }) => (isActive ? "#000" : "#ccc")};
  transition: background-color 0.3s;

  /* 애니메이션 조건부 적용 */
  ${({ shouldAnimate }) =>
    shouldAnimate &&
    css`
      animation: ${pulseOnce} 0.6s ease;
    `}
`;
