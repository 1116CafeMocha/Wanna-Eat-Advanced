import styled from "styled-components";
import theme from "@/styles/theme.ts";

const DashBoardStyled = styled.div`
  display: flex;
  flex-direction: row;
  /* align-items: center; */

  width: 100%;
  height: auto;
  background-color: ${theme.color.lightgray};
`;

const DashBoardContainerStyled = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
`;

export { DashBoardStyled, DashBoardContainerStyled };
