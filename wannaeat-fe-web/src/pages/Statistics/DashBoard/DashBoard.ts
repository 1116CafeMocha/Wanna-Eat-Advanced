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
  /* background-color: blue; */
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
  font-size: 22px;
  margin-bottom: 1%;
`;

const SubTitleStyled = styled.div`
  opacity: 0.4;
  font-size: 12.4px;
`;

const ReportWrapperStyled = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: end;
  width: 100%;
  height: 80%;
`;

const ReportContainerStyled = styled.div`
  width: 25%;
  height: 65%;
  padding: 3%;
  border-radius: 1.25rem;
  background: #fff;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);
  flex-shrink: 0;
`;

const ReportHeaderStyled = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: start;
  width: 100%;
`;

const ReportTitleStyled = styled.div`
  margin-left: 8%;
`;

const ReportContentStyled = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  height: 100%;
`;

const ReportValueStyled = styled.div`
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 15%;
`;

const ReportChangeWrapperStyled = styled.div`
  display: flex;
  flex-direction: row;
  font-size: 13px;
`;

const ReportChangeValueStyled = styled.div`
  color: #23c581;
  font-weight: 600;
`;

const ReportChangeTextStyled = styled.div`
  margin-left: 5%;
  color: #707b81;
  font-weight: 400;
`;

const RecordStyled = styled.div`
  width: 5%;
  height: 42.5%;
  padding: 1.5%;
  border-radius: 0.625rem;
  background: #fff;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);
`;

export {
  DashBoardStyled,
  DashBoardContainerStyled,
  DailyReportStyled,
  TitleWrapperStyled,
  TitleStyled,
  SubTitleStyled,
  ReportContainerStyled,
  ReportWrapperStyled,
  ReportHeaderStyled,
  ReportTitleStyled,
  ReportContentStyled,
  ReportValueStyled,
  ReportChangeWrapperStyled,
  ReportChangeValueStyled,
  ReportChangeTextStyled,
  RecordStyled,
};
