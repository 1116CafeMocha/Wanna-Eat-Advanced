import theme from "@/styles/theme";
import styled from "styled-components";

// 모달 컨테이너
export const MapModalContainer = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  background: white;
  border-radius: 8px;
  max-width: 360px; // 크기를 조정하세요
  width: 80%; // 반응형을 위해 가로 폭은 80%
  height: 80%; // 높이도 80%로 설정하여 충분한 공간 확보
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  z-index: 1000; // 다른 요소 위에 표시되도록 z-index 설정
  @media (min-width: 480px) {
    > * {
      justify-content: center;
      max-width: 360px;
    }
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5); // 반투명 배경
  z-index: 999; // 모달 뒤에 표시되도록 z-index 설정
`;

export const NoticeText = styled.p`
  font-size: ${theme.fontSize.px17};
  text-align: center;
`;

export const ButtonWrapper = styled.div`
  display: flex;
  justify-content: space-evenly;
  width: 100%;
`;

export const ConfirmButton = styled.button`
  width: 30%; /* 버튼 너비 조정 */
  height: 40px; /* 버튼 높이 조정 */
  background-color: ${theme.color.primary}; /* 버튼 배경색 */
  color: #ffffff; /* 텍스트 색상 */
  font-size: 16px; /* 텍스트 크기 */
  font-weight: bold;
  border: none;
  border-radius: 8px; /* 모서리를 둥글게 */
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #ec6200; /* 호버 시 색상 */
  }

  &:active {
    background-color: #e56e27; /* 클릭 시 색상 */
  }
`;

export const CancelButton = styled.button`
  width: 30%;
  height: 40px;
  background-color: ${theme.color.disabled};
  /* color: #ffffff;  */
  font-size: 16px;
  font-weight: bold;
  border: none;
  border-radius: 8px; /* 모서리를 둥글게 */
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #b0b0b0; /* 호버 시 색상 */
  }

  &:active {
    background-color: #8c8c8c; /* 클릭 시 색상 */
  }
`;
