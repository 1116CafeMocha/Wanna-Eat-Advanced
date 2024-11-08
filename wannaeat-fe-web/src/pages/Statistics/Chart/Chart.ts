import styled from "styled-components";
import theme from "@/styles/theme.ts";

const ChartStyled = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  /* align-items: center; */
  width: auto;
  min-height: 100vh;
  background-color: ${theme.color.lightgray};
  /* padding-top: 15vh;
  padding-bottom: 5vh; */
  padding-inline: 10vw;
`;

const ChartContainerStyled = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  width: 100%;
  height: 80vh;
  margin-top: 15vh;
  margin-bottom: 5vh;
`;

const ContentContainerStyled = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  width: 100%;
  height: 51%;
  flex-grow: 1;
`;

const DailyReportStyled = styled.div`
  width: 46%;
  height: 83%;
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
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  width: 25%;
  height: 90%;
  padding: 3%;
  border-radius: 1.25rem;
  background: transparent;
  flex-shrink: 0;

  transition: transform 0.3s ease;
  &:hover {
    transform: scale(1.05);
  }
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
  margin-bottom: 10%;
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
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 28%;
  height: 85%;
  padding: 1%;
  border-radius: 0.625rem;
  background: #fff;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);
`;

const RecordHeaderStyled = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 95%;
  height: 22%;
  border-radius: 1.125rem;
  background: rgba(255, 101, 40, 0.1);
  font-family: "Freesentation-6SemiBold";
  font-size: 17px;

  img {
    margin-left: 2%;
  }
`;

const RecordContentStyled = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  width: 95%;
  height: 20%;
  margin-top: 5%;
  img {
    width: 40px;
    height: 40px;
    margin-left: 5%;
    transition: transform 0.3s ease;
  }
  div {
    transition: transform 0.3s ease;
  }
  &:hover {
    img {
      transform: scale(1.25);
    }
    div {
      transform: scale(1.06);
    }
  }
`;

const RecordContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  margin-left: 8%;
`;

const RecordTitleStyled = styled.div`
  font-family: "Freesentation-4Regular";
  font-size: 18px;
`;

const RecordValueStyled = styled.div`
  font-family: "Freesentation-4Regular";
  font-size: 14px;
  opacity: 0.4;
`;

const MenuListStyled = styled.div`
  width: 20.5%;
  height: 83%;
  padding: 1.5%;
  border-radius: 0.625rem;
  background: #fff;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);
`;

export {
  ChartStyled,
  ChartContainerStyled,
  ContentContainerStyled,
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
  RecordHeaderStyled,
  RecordContentStyled,
  RecordContentWrapper,
  RecordTitleStyled,
  RecordValueStyled,
  MenuListStyled,
};
