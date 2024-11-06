import styled from "styled-components";
import theme from "../../styles/theme";

export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${theme.color.accent};
`;

export const MainTitleStyled = styled.p`
  font-size: 5.625rem;
`;
export const MainTitleBanner = styled.div`
  margin: 5% 15% 0 0;
  padding: 5% 15% 0 15%;
`;

export const MenuItemContainer = styled.div`
  background-color: pink;
  align-content: center;
  height: 40vh;
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  padding: 0 5vw;
`;
