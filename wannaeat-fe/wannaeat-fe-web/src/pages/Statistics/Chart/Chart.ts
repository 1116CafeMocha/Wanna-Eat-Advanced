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
  MenuListStyled,
};
