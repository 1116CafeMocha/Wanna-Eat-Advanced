import styled from "styled-components";
import theme from "@/styles/theme.ts";

const CalendarStyled = styled.div`
  display: flex;
  flex-direction: row;
  /* align-items: center; */
  width: auto;
  min-height: 100vh;
  background-color: ${theme.color.lightgray};
  /* padding-top: 15vh;
  padding-bottom: 5vh; */
  padding-inline: 10vw;
`;

const CalendarContainerStyled = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  margin-top: 15vh;
  margin-bottom: 5vh;
`;

export { CalendarStyled, CalendarContainerStyled };
