import styled from "styled-components";
import theme from "../../styles/theme";

export const HeaderStyled = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 10vh;
  background: rgba(255, 255, 255, 0.5); // 흰색 배경에 50% 투명도
  padding: 0 5%;
  display: flex;
  align-items: center;
  z-index: 1000; // 다른 요소들보다 높은 값으로 설정
`;

export const LogoStyled = styled.p<{ fontSize: string }>`
  font-weight: 400;
  font-style: normal;
 

  font-size: ${(props) => {
    if (props.fontSize) {
      return props.fontSize;
    } else {
      return theme.fontSize.px25; // fontSize prop이 없으면 theme.fontSize.px25로 default 설정
    }
  }};

  span {
    color: black;
  }

  .highlight {
    font-family: "Pacifico", cursive;
    color: ${theme.color.primary};
  }


    font-family: "Pacifico", cursive;
    width: 10%;
  }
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
