import styled from "styled-components";

export const MultiPageContainer = styled.div`
  transition: transform 0.6s ease; // 전환 효과
  transform: ${({ pageIndex }: { pageIndex: number }) =>
    `translateY(-${pageIndex * 100}vh)`}; // 각 페이지를 화면 크기 기준으로 이동
`;

export const ContainerWrapper = styled.div`
  overflow: hidden;
  height: 100vh;
`;
