import styled from "styled-components";
import theme from "@/styles/theme.ts";

import Calendar from "react-calendar";

const CalendarPageStyled = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  /* align-items: center; */
  width: auto;
  min-height: 100vh;
  background-color: ${theme.color.lightgray};
  /* padding-top: 15vh;
  padding-bottom: 5vh; */
  padding-inline: 8vw;
`;

const CalendarContainerStyled = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 80vh;
  margin-top: 15vh;
  margin-bottom: 5vh;
`;

const UpperContainerStyled = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 10%;
`;

const LowerContanerStyled = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 90%;
`;

const ChartContainer = styled.div`
  width: 70%;
  height: 100%;
`;

const CalendarContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  height: 90%;
`;

const CalendarComponentWrapper = styled.div`
  width: 100%;
  height: 95%;
  border-radius: 0.625rem;
  background: #fff;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);
  margin-top: 5%;
  margin-left: 1%;
  margin-right: 2%;
`;

const CalendarInfoWrapper = styled.div`
  margin-top: 5%;
  width: 40%;
  height: 80%;
`;

const HeaderStyled = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;

  width: 15%;
  height: 60%;

  margin-top: 6px;
  margin-bottom: 10px;

  border-radius: 0.625rem;
  background: #fff;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);

  .arrow {
    cursor: pointer;
    width: 18px;
    height: 18px;
  }
`;

const CircleWrapper = styled.div`
  display: flex;
  margin: 0 3px;
`;

const CountText = styled.p`
  font-size: 8px;
  font-weight: bold;

  @media (min-width: 480px) {
    font-size: 10px;
  }
`;

const CalendarWrapper = styled.div`
  background-color: white;
  text-align: -webkit-center;
  border-radius: 8px;
  margin: 10px;
  border: 1px solid ${theme.color.gray};
`;

const CalendarStyled = styled(Calendar)`
  .react-calendar {
    width: 90%;
    max-width: 100%;
    background-color: #fff;
    color: #222;
    border-radius: 8px;
    line-height: 1.125em;
    text-align: -webkit-center;
  }

  .react-calendar__navigation {
    display: none;
  }

  .react-calendar__tile {
    border: 0.5px solid ${theme.color.gray};
    background: white;
    height: 2.5rem;
    width: 40px;
    font-weight: bold;
    font-size: 10px;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    padding: 5px;
    @media (min-width: 480px) {
      height: 4rem;
      font-size: 15px;
    }
  }
  .react-calendar__tile:enabled:hover,
  .react-calendar__tile:enabled:focus {
    background: #ff6528;
    color: white;
    border-radius: 6px;
    border: none;
    font-weight: bold;
  }
  .react-calendar__tile--now {
    background: #fff1aa;
    border-radius: 6px;
    font-weight: bold;
    color: black;
    border: none;
  }
  .react-calendar__tile--active {
    background: #ff6528;
    border-radius: 6px;
    font-weight: bold;
    color: white;
    border: none;
  }
`;

const DateStyled = styled.div`
  font-size: ${theme.fontSize.px13};
  font-weight: ${theme.fontWeight.bold};
  margin-inline: 10px;

  @media (min-width: 480px) {
    font-size: ${theme.fontSize.px17};
    margin-inline: 10px;
  }
`;

const TotalRevenueStyled = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  text-align: center;
  font-size: ${theme.fontSize.px15};
  font-weight: ${theme.fontWeight.bold};

  @media (min-width: 480px) {
    font-size: ${theme.fontSize.px21};
    margin-block: 20px;
  }
`;

const TotalRevenueValueStyled = styled.div`
  font-weight: ${theme.fontWeight.bold};
  color: ${theme.color.primary};
  margin-inline: 2%;
`;

const RevenueInfoWrapperStyled = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  padding: 5%;
  width: 90%;
  height: 20vh;
  background-color: #fff9db;

  border-radius: 0.625rem;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);

  div {
    font-weight: ${theme.fontWeight.bold};
  }
`;

const RevenueInfoContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  height: 50%;
`;

const ReservationChartWrapper = styled.div`
  width: 95%;
  height: 45%;
  margin-bottom: 5%;

  background-color: white;
  border-radius: 0.625rem;
  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);
  padding: 1.5%;
`;

const TitleWrapperStyled = styled.div`
  display: flex;
  flex-direction: column;
  font-family: "Freesentation-4Regular";
  margin-left: 1%;
`;

const TitleStyled = styled.div`
  font-size: 20px;
  margin-bottom: 1%;
`;

const SubTitleStyled = styled.div`
  opacity: 0.4;
  font-size: 12.4px;
`;

export {
  CalendarPageStyled,
  CalendarContainerStyled,
  UpperContainerStyled,
  LowerContanerStyled,
  ChartContainer,
  CalendarContainer,
  CalendarComponentWrapper,
  CalendarInfoWrapper,
  HeaderStyled,
  CircleWrapper,
  CountText,
  CalendarWrapper,
  CalendarStyled,
  DateStyled,
  TotalRevenueStyled,
  TotalRevenueValueStyled,
  RevenueInfoWrapperStyled,
  RevenueInfoContainer,
  ReservationChartWrapper,
  TitleWrapperStyled,
  TitleStyled,
  SubTitleStyled,
};
