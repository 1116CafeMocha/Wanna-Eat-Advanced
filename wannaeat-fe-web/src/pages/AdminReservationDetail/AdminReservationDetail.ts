import styled from "styled-components";
import theme from "@/styles/theme";

export const DetailContainer = styled.div`
  display: flex;
  /* justify-content: space-between; */
  height: 90vh;
  margin-top: 10vh;
  padding: 0% 10vw;
  border-radius: 10px;
`;

export const DetailTitle = styled.p`
  text-align: center;
  font-size: ${theme.fontSize.px40};
  color: ${theme.color.primary};
  margin: 8%;
`;

export const LeftSection = styled.div`
  width: 51%; // 전체의 절반
  display: flex;
  flex-direction: column;
  background-color: rgba(255, 241, 170, 0.5);
  /* gap: 20px; */
`;

export const RightSection = styled.div``; // 동일한 스타일을 적용

export const ItemContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: nowrap;
  width: 100%;
  overflow: hidden;
`;

export const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  /* background-color: #ffffff; */
  width: 20%;
  margin: 1%;
  padding: 5% 2%;
  border-radius: 10px;
  /* box-shadow: 0 2px 4px rgba(255, 255, 255, 0.5); */
`;

export const IconWrapper = styled.div`
  width: 3.75rem;
  height: 3.75rem;
  img {
    width: 100%;
    height: 100%;
  }
`;

export const DetailText = styled.span`
  font-size: ${theme.fontSize.px17};
  margin-top: 5%;
  white-space: nowrap; // 줄바꿈 방지
  overflow: hidden; // 넘치는 텍스트 숨김
  text-overflow: ellipsis; // 넘치는 텍스트에 '...' 표시
  max-width: 90%;
  flex-shrink: 1;
`;
