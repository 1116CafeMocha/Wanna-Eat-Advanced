import styled from "styled-components";
import theme from "@/styles/theme.ts";

const DashBoardStyled = styled.div`
  display: flex;
  flex-direction: row;
  /* align-items: center; */
  width: auto;
  height: 100vh;
  background-color: ${theme.color.lightgray};
  padding-top: 10vh;
  padding-inline: 10vw;
`;

const DashBoardContainerStyled = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
`;

export { DashBoardStyled, DashBoardContainerStyled };
