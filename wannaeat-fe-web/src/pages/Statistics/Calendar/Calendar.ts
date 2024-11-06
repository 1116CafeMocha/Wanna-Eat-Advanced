import styled from "styled-components";
import theme from "@/styles/theme.ts";

const CalendarStyled = styled.div`
  display: flex;
  flex-direction: row;
  /* align-items: center; */
  width: auto;
  height: 100vh;
  background-color: ${theme.color.lightgray};
  padding-top: 10vh;
  padding-inline: 10vw;
`;

export { CalendarStyled };
