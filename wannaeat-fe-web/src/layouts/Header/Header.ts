import styled from "styled-components";
import theme from "../../styles/theme";

export const HeaderStyled = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 10vh;
  background: rgba(255, 255, 255, 0.5);
  padding: 0 5%;
  display: flex;
  align-items: center;
  z-index: 1000;
`;

export const LogoStyled = styled.p<{ fontSize?: string }>`
  font-weight: 400;
  font-style: normal;

  font-size: ${(props) => props.fontSize || theme.fontSize.px25};

  span {
    color: black;
  }

  .highlight {
    font-family: "Pacifico", cursive;
    color: ${theme.color.primary};
    font-size: ${(props) => props.fontSize || theme.fontSize.px25};
  }

  font-family: "Pacifico", cursive;
  align-content: center;
`;

export const TabStyled = styled.div`
  display: flex;
  justify-content: space-between;
  width: 80%;
`;

export const TabContainer = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
`;

export const LoginStyled = styled.div``;

LogoStyled.defaultProps = {
  fontSize: theme.fontSize.px25,
};
