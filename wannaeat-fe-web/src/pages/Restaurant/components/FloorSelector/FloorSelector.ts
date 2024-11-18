import styled from "styled-components";
import theme from "@/styles/theme.ts";

interface FloorSelectorButtonProps {
  isActive: boolean;
}

const FloorSelectorStyled = styled.div`
  display: flex;
  justify-content: center;
  margin-block: 0.5rem;
`;

const FloorSelectorButtonStyled = styled.button<FloorSelectorButtonProps>`
  margin: 0 10px;
  padding: 10px 20px;
  font-size: ${theme.fontSize.px13};
  font-weight: 500;
  background-color: ${({ isActive }) =>
    isActive ? theme.color.primary : "white"};
  color: ${({ isActive }) => (isActive ? "white" : "black")};
  border: none;
  border-radius: 0.625rem;
  box-shadow: 2px 2px 2px 0px rgba(0, 0, 0, 0.25);
  cursor: pointer;

  &:active {
    background-color: ${({ isActive }) =>
      !isActive ? theme.color.primary : "#FFAC76"};
    transform: scale(0.96);
  }

  transition: transform 0.3s ease;
  &:hover {
    transform: scale(1.06);
  }
`;

export { FloorSelectorStyled, FloorSelectorButtonStyled };
