import styled from "styled-components";
import theme from "@/styles/theme.ts";

const DashBoardStyled = styled.div`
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

const DashBoardContainerStyled = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  height: 80vh;
  margin-top: 15vh;
  margin-bottom: 5vh;
  background-color: blue;
`;

const DailyReportStyled = styled.div`
  width: 65%;
  height: 42.5%;
  padding: 1.5%;
  border-radius: 0.625rem;
  background: #fff;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);
`;

const TitleWrapperStyled = styled.div`
  display: flex;
  flex-direction: column;
  font-family: "Freesentation-4Regular";
`;

const TitleStyled = styled.div`
  font-size: 25px;
  margin-bottom: 1%;
`;

const SubTitleStyled = styled.div`
  opacity: 0.4;
  font-size: 14.4px;
`;

export {
  DashBoardStyled,
  DashBoardContainerStyled,
  DailyReportStyled,
  TitleWrapperStyled,
  TitleStyled,
  SubTitleStyled,
};
