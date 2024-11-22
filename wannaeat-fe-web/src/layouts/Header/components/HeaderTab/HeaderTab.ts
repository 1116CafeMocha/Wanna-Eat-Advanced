import styled from "styled-components";
import theme from "../../../../styles/theme";

export const HeaderTabButton = styled.button`
  background: none;
  border: none;
  font-size: ${theme.fontSize.px25};
  margin: 0 3rem;
  position: relative;
  cursor: pointer;
  transition: transform 0.2s ease-in-out;
  &:hover {
    transform: translateY(-2px);
  }
  z-index: 1;
`;
