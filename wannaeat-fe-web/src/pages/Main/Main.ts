import styled from "styled-components";
import theme from "../../styles/theme";

export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${theme.color.accent};
  height: 100vh;
`;

export const MainTitleStyled = styled.span`
  font-size: 5rem;
  font-family: "Freesentation-6SemiBold";
`;
export const MainTitleBanner = styled.div`
  margin: 3% 10% 0 0;
  padding: 6% 10% 0 15%;
`;

export const MenuItemContainer = styled.div`
  align-content: center;
  text-align: center;
  height: 40vh;
  width: 85%;
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  padding: 0 5vw;
  align-self: center;
`;

export const ArrowButton = styled.img`
  width: 50px;
  height: 50px;
`;

export const ArrowContainer = styled.div`
  display: flex;
  justify-content: center;
`;
