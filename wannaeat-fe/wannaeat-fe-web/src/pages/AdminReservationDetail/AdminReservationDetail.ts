import styled from "styled-components";
import theme from "@/styles/theme";

export const DetailContainer = styled.div`
  display: flex;
  justify-content: space-between;
  height: 80vh;
  top: 15vh;
  left: 10vw;
  right: 10vw;
  border-radius: 10px;
  padding: 0 10vw;
  position: absolute;
  box-sizing: border-box;
`;

export const DetailTitle = styled.p`
  text-align: center;
  font-size: ${theme.fontSize.px40};
  color: ${theme.color.primary};
  margin: 5%;
`;

export const LeftSection = styled.div`
  width: 48%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: rgba(255, 241, 170, 0.5);
  gap: 10px;
  height: 100%;
  padding: 2% 3%;
  box-sizing: border-box;
`;

export const RightSection = styled.div`
  width: 48%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  background-color: ${theme.color.white};
  padding: 3% 5%;
  gap: 20px; /* 요소들 간의 간격 */
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1); /* 약간의 그림자 추가 */
  box-sizing: border-box;
`;

export const RowContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
  width: 100%;
`;

export const ItemContainer = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: center;
  gap: 5px;
  width: 100%;
`;

export const DetailItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 30%;
  padding: 2% 1%;
  border-radius: 10px;
`;

export const IconWrapper = styled.div`
  width: 2.5rem;
  height: 2.5rem;
  img {
    width: 100%;
    height: 100%;
  }
`;

export const DetailText = styled.span`
  font-size: ${theme.fontSize.px15};
  margin-top: 5%;
`;

export const MenuTitle = styled.p`
  font-size: ${theme.fontSize.px30};
  padding-top: 5%;
  color: ${theme.color.primary};
  font-weight: bold;
`;

export const MenuList = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  gap: 12px;
  max-height: 50vh; /* 최대 높이를 설정하여 스크롤 방지 */
  overflow-y: auto; /* 스크롤이 가능하도록 설정 */

  /* 스크롤바 스타일링 */
  ::-webkit-scrollbar {
    width: 8px; /* 스크롤바 너비 */
  }

  ::-webkit-scrollbar-track {
    background: #f2f2f2; /* 스크롤바 트랙 배경색 */
    border-radius: 10px;
  }

  ::-webkit-scrollbar-thumb {
    background-color: #ff6528; /* 스크롤바 색상 */
    border-radius: 10px; /* 스크롤바 모서리 */
    border: 2px solid #f2f2f2; /* 스크롤바와 트랙 사이 여백 */
  }

  /* 스크롤바가 보이지 않게 할 때 (선택사항) */
  scrollbar-width: thin; /* Firefox */
  scrollbar-color: #ff6528 #f2f2f2;
`;

export const MenuItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background-color: #f9f9f9;
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.1);
  
  span {
    width: 25%;
    font-weight: 500;
    font-size: ${theme.fontSize.px15}; 
  }
`;

export const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const QuantityButton = styled.button`
  background-color: white;
  width: 24px;
  height: 24px;
  color: rgba(212, 212, 212, 1);
  border: 1px solid rgba(212, 212, 212, 1);
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  transition: transform 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: scale(1.1); /* 크기 확대 */
    background-color: rgba(255, 101, 40, 0.2); /* 배경색 변경 */
    box-shadow: 0 2px 8px rgba(255, 101, 40, 0.5); /* 그림자 효과 */
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
export const TabContainerWrapper = styled.div`
  width: 100%;
  height: 40px;
  margin-bottom: 10px; /* 탭과 메뉴 리스트 사이 간격 추가 */
  background-color: whilte; /* 탭 컨테이너 배경색 추가 */
  padding: 5px 5px; /* 탭 컨테이너의 패딩 추가 */
  border-radius: 8px;
`;

export const ButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
  width: 100%;
`;

export const ActionButton = styled.button`
  padding: 10px 20px;
  background-color: #ff6528;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 16px;
  font-weight: bold;
  flex: 1;
  margin: 0 5px;

  &:hover {
    background-color: #ff8547;
  }
`;