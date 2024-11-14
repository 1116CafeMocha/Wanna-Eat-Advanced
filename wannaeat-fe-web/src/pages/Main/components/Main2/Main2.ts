import styled from "styled-components";
import theme from "@/styles/theme";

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

interface StepButtonProps {
  active: boolean;
}

export const StepButton = styled.button<StepButtonProps>`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  font-size: ${theme.fontSize.px25};
  font-family: "Freesentation-6SemiBold";
  color: white;
  background-color: ${({ active }) => (active ? "#e74545" : "#333333")};
  border: none;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${({ active }) => (active ? "#c03030" : "#555555")};
  }
`;

export const ContentContainer = styled.div`
  width: 35%;
  height: 67%;
  margin: 3% 16%;
  padding: 2rem;
  background-color: ${theme.color.white};
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`;

export const StepBox = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  padding: 0 2rem;
`;

export const StepWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`;

export const StepContext = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: 5px;
`;

export const StepText = styled.p`
  font-size: ${theme.fontSize.px17};
  font-family: "Freesentation-6SemiBold";
  margin-bottom: ${theme.fontSize.px11};
`;

export const StepContent = styled.p`
  font-size: ${theme.fontSize.px21};
  font-family: "Freesentation-6SemiBold";
`;
