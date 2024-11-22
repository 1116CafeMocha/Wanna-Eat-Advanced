import styled from "styled-components";
import theme from "../../../../styles/theme";

export const LoginButtonStyled = styled.p`
  font-size: ${theme.fontSize.px25};
  user-select: none;
  -webkit-user-drag: none;
  cursor: pointer;

  transition: transform 0.2s ease-in-out;
  &:hover {
    transform: translateY(-2px);
  }
`;
