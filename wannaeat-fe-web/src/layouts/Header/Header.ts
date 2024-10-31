import styled from "styled-components";
import theme from "../../styles/theme";

export const HeaderStyled = styled.div`
  height: 10vh;
  background: pink;
  padding: 0 5%;
  display: flex;
  align-items: center;
`;

export const LogoStyled = styled.p`
  font-weight: 400;
  font-style: normal;
  font-size: ${theme.fontSize.px25};

  span {
    color: black;
  }

  .highlight {
    font-family: "Pacifico", cursive;
    color: ${theme.color.primary};
  }

  * {
    font-family: "Pacifico", cursive;
  }
`;

export const TabStyled = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const TabContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
`;

export const LoginStyled = styled.div``;
