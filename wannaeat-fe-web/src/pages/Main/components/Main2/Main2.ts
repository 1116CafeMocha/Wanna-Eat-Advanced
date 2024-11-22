import styled from "styled-components";
import theme from "@/styles/theme";

interface StepButtonProps {
  active: boolean;
}

interface StepTextProps {
  active: boolean;
}

export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: #feb8b8;
  height: 100vh;
`;

export const MainTitleBanner = styled.div`
  margin: 4% 13% 0 0;
  padding: 4% 13% 0 12%;
`;

export const MainTitle = styled.div`
  font-size: 5rem;
  font-family: "Freesentation-6SemiBold";

  .highlight {
    color: #e74545;
    font-size: 5rem;
    font-family: "Freesentation-6SemiBold";
  }
`;

export const StepsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 3%;
  padding-left: 10%;
`;

export const StepButton = styled.button<StepButtonProps>`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  font-size: ${theme.fontSize.px25};
  font-family: "Freesentation-6SemiBold";
  color: white;
  background-color: ${({ active }) => (active ? "#F24040" : "#333333")};
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${({ active }) => (active ? "#c03030" : "#555555")};
  }
`;

export const ContentContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden; /* 넘치는 이미지 숨기기 */
  position: relative; /* 자식 요소 정렬을 위한 상대 위치 지정 */
  width: 40%;
  height: 85%;
  margin: 3% 16%;
  background-color: #feb8b8;
  border-radius: 10px;
`;

export const StyledImg = styled.img`
  max-width: 100%; /* 컨테이너 너비에 맞춤 */
  max-height: 100%; /* 컨테이너 높이에 맞춤 */
  object-fit: contain; /* 비율 유지하며 축소 */
  position: absolute; /* 컨테이너 내 위치 정렬 */
`;

export const StepBox = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding-left: 0 2rem;
`;

export const StepWrapper = styled.div`
  display: flex;
  align-items: center;
  margin-top: auto;
  gap: 2rem;
`;

export const StepContext = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 5px;
`;

export const StepText = styled.p<StepTextProps>`
  font-size: ${theme.fontSize.px17};
  font-family: "Freesentation-6SemiBold";
  margin-bottom: ${theme.fontSize.px11};
  color: ${({ active }) =>
    active ? "#F24040" : "black"}; /* active 상태에 따라 색상 변경 */
`;

export const StepContent = styled.p<StepTextProps>`
  font-size: ${theme.fontSize.px21};
  font-family: "Freesentation-6SemiBold";
  color: ${({ active }) =>
    active ? "#F24040" : "black"}; /* active 상태에 따라 색상 변경 */
`;
