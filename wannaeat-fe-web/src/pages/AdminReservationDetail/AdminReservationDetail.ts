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
  width: 48%; // 전체의 절반
  display: flex;
  flex-direction: column;
  background-color: rgba(255, 241, 170, 0.5);
  padding: 2% 5%;
  /* gap: 20px; */
`;

export const RightSection = styled(LeftSection)`
  width: 48%;
  display: flex;
  flex-direction: column;
  background-color: ${theme.color.white};
  padding: 2% 5%;
`;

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
  width: 20%;
  margin: 1%;
  padding: 5% 2%;
  border-radius: 10px;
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
  /* white-space: nowrap; // 줄바꿈 방지
  overflow: hidden; // 넘치는 텍스트 숨김
  text-overflow: ellipsis; // 넘치는 텍스트에 '...' 표시
  max-width: 100%; */
  /* flex-shrink: 1; */
`;

export const MenuTitle = styled.p`
  /* text-align: center; */
  font-size: ${theme.fontSize.px40};
  padding-top: 6%;
  margin: 0 8%;
`;

export const MenuList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const MenuItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 15px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background-color: #fefefe;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1); /* 리스트 아이템 그림자 */

  /* 메뉴 이름을 고정된 너비로 설정하여 일관된 위치에 배치 */
  span {
    width: 25%;
    /* text-align: left; */
  }
`;

export const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`;

export const QuantityButton = styled.button`
  background-color: white;
  width: 23px;
  height: 23px;
  color: rgba(212, 212, 212, 1);
  border: 1px solid rgba(212, 212, 212, 1);
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const TabContainerWrapper = styled.div`
  display: flex;
  justify-content: flex-start; /* 왼쪽 정렬 */
  width: 100%;
  margin: 2% 5%;
`;
