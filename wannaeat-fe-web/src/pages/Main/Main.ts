import styled from "styled-components";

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
