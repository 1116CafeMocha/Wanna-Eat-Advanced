import theme from "@/styles/theme";
import styled from "styled-components";

export const ModalContainer = styled.div`
  position: absolute;
  top: 9vh;
  right: 15%;
  width: 25%;
  max-height: 70vh;
  padding: 20px;
  background-color: ${theme.color.white};
  border: 1px solid ${theme.color.disabled};
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  border-radius: 10px;
  z-index: 10000;
  overflow-y: auto; /* 세로 스크롤 활성화 */
  scrollbar-width: none; /* Firefox에서 스크롤바 숨기기 */

  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari에서 스크롤바 숨기기 */
  }
`;

export const AlarmTitle = styled.p`
  margin-left: 3%;
  font-size: ${theme.fontSize.px21};
  font-family: "Freesentation-6SemiBold";
`;

export const ModalContent = styled.div`
  overflow-y: auto;
  max-height: calc(
    70vh - 100px
  ); /* ModalContainer에서 WETab과 AlarmTitle 높이를 제외한 값 */
  scrollbar-width: none; /* Firefox에서 스크롤바 숨기기 */

  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari에서 스크롤바 숨기기 */
  }
`;
