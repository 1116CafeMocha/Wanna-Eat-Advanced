import { useEffect, useState } from "react";
import {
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
} from "./Calendar.ts";

import Sidebar from "../components/Sidebar/Sidebar.tsx";
import WEColumn from "../components/WEColumn/WEColumn.tsx";
import WELine from "../components/WELine/WELine.tsx";

import LeftArrow from "@/assets/statistics/arrow-left-carrot.svg?react";
import RightArrow from "@/assets/statistics/arrow-right-carrot.svg?react";

import { authClientInstance } from "@/utils/http-client.ts";
import moment from "moment";

interface StatisticsData {
  dayStatistics: DayStatistics;
  hourStatistics: HourStatistics;
  turnoverRate: number;
  averageUsageTime: number;
  totalRevenue: number;
  revenues: Revenues;
}

interface DayStatistics {
  [key: string]: number;
}

interface HourStatistics {
  [key: string]: number;
}

interface RevenueDetails {
  revenue: number;
  reservationCnt: number;
}

interface Revenues {
  [key: string]: RevenueDetails;
}

const Calendar = () => {
  const currentDate = new Date();

  const [currentYear, setCurrentYear] = useState(currentDate.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(currentDate.getMonth() + 1);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedRevenue, setSelectedRevenue] = useState<RevenueDetails>({
    revenue: 0,
    reservationCnt: 0,
  });

  const [dayStatistics, setDayStatistics] = useState<{
    categories: string[];
    series: { name: string; data: number[] }[];
  }>({
    categories: [],
    series: [],
  });

  const [hourStatistics, setHourStatistics] = useState<{
    categories: string[];
    series: { name: string; data: number[] }[];
  }>({
    categories: [],
    series: [],
  });

  const [statistics, setStatistics] = useState<StatisticsData>({
    dayStatistics: {},
    hourStatistics: {},
    turnoverRate: 0.0,
    averageUsageTime: 0,
    totalRevenue: 0,
    revenues: {},
  });

  // useEffect(() => {
  //   fetchStatistics(currentYear, currentMonth);
  // }, []);

  useEffect(() => {
    fetchStatistics(currentYear, currentMonth);
    setSelectedDate(null);
  }, [currentYear, currentMonth]);

  const fetchStatistics = async (year: number, month: number) => {
    try {
      const response = await authClientInstance.get(
        `/api/statistics/restaurants/month?year=${year}&month=${month}`
      );

      console.log("response: ", response);
      const data = response.data.data;

      const dayStatisticsLabels = Object.keys(data.dayStatistics);
      const dayStatisticsSeries = Object.values(data.dayStatistics) as number[];

      const hourStatisticsLabels = Object.keys(data.hourStatistics);
      const hourStatisticsSeries = Object.values(
        data.hourStatistics
      ) as number[];

      setStatistics(data);
      setDayStatistics({
        categories: dayStatisticsLabels,
        series: [
          {
            name: "예약 수",
            data: dayStatisticsSeries,
          },
        ],
      });
      setHourStatistics({
        categories: hourStatisticsLabels,
        series: [
          {
            name: "예약 수",
            data: hourStatisticsSeries,
          },
        ],
      });
    } catch (error) {
      console.error("월 매출 데이터 요청 실패", error);
    }
  };

  const handlePreviousMonth = () => {
    setCurrentMonth((prevMonth) => {
      if (prevMonth === 1) {
        setCurrentYear((prevYear) => prevYear - 1);
        return 12;
      }
      return prevMonth - 1;
    });
  };

  const handleNextMonth = () => {
    setCurrentMonth((prevMonth) => {
      if (
        currentDate.getMonth() + 1 === prevMonth &&
        currentDate.getFullYear() === currentYear
      ) {
        return prevMonth;
      }

      if (prevMonth === 12) {
        setCurrentYear((prevYear) => prevYear + 1);
        return 1;
      }
      return prevMonth + 1;
    });
  };

  const addContent = (props: any) => {
    const { date, view } = props;
    if (view === "month") {
      const contents = [];

      const formattedDate = moment(date).format("YYYY-MM-DD");
      const revenueData = statistics.revenues[formattedDate];

      if (revenueData) {
        contents.push(
          <CircleWrapper key={formattedDate}>
            <CountText>{revenueData.revenue.toLocaleString()} 원</CountText>
          </CircleWrapper>
        );
      }

      return <div>{contents}</div>;
    }
    return null;
  };

  const handleDateClick = (date: Date) => {
    const yearMonthDay = moment(date).format("YYYY-MM-DD");
    if (!Object.keys(statistics.revenues).includes(yearMonthDay)) {
      setSelectedDate(null);
      return;
    }
    const formattedDate = moment(date).format("YYYY-MM-DD");
    const revenueData = statistics.revenues[formattedDate] || {};
    setSelectedDate(formattedDate);
    setSelectedRevenue(revenueData);
  };

  return (
    <>
      <Sidebar />
      <CalendarPageStyled>
        <CalendarContainerStyled>
          <UpperContainerStyled>
            <HeaderStyled>
              <LeftArrow className="arrow" onClick={handlePreviousMonth} />
              <DateStyled>
                {currentYear}.{currentMonth.toString().padStart(2, "0")}
              </DateStyled>
              <RightArrow className="arrow" onClick={handleNextMonth} />
            </HeaderStyled>
          </UpperContainerStyled>
          <LowerContanerStyled>
            <ChartContainer>
              <ReservationChartWrapper>
                <TitleWrapperStyled>
                  <TitleStyled>요일별 예약 수</TitleStyled>
                  <SubTitleStyled>
                    Number of reservations by day of the week
                  </SubTitleStyled>
                </TitleWrapperStyled>
                {dayStatistics.categories.length > 0 &&
                  dayStatistics.series.length > 0 && (
                    <WEColumn
                      categories={dayStatistics.categories}
                      series={dayStatistics.series}
                      isRevenue={true}
                    />
                  )}
              </ReservationChartWrapper>
              <ReservationChartWrapper>
                <TitleWrapperStyled>
                  <TitleStyled>시간별 예약 수</TitleStyled>
                  <SubTitleStyled>
                    Number of reservations per hour
                  </SubTitleStyled>
                </TitleWrapperStyled>
                {dayStatistics.categories.length > 0 &&
                  dayStatistics.series.length > 0 && (
                    <WELine
                      categories={hourStatistics.categories}
                      series={hourStatistics.series}
                    />
                  )}
              </ReservationChartWrapper>
            </ChartContainer>
            <CalendarContainer>
              <CalendarComponentWrapper>
                <TotalRevenueStyled>
                  총 매출
                  <TotalRevenueValueStyled>
                    {statistics.totalRevenue.toLocaleString()}
                  </TotalRevenueValueStyled>
                  원
                </TotalRevenueStyled>
                <CalendarWrapper>
                  <CalendarStyled
                    key={`${currentYear}-${currentMonth}-${statistics.totalRevenue}`}
                    showNeighboringMonth={false}
                    tileContent={addContent}
                    onClickDay={handleDateClick}
                    value={
                      selectedDate
                        ? new Date(selectedDate)
                        : new Date(currentYear, currentMonth - 1)
                    }
                  />
                </CalendarWrapper>
              </CalendarComponentWrapper>
              <CalendarInfoWrapper>
                {selectedDate && (
                  <RevenueInfoContainer>
                    <RevenueInfoWrapperStyled>
                      <div>{selectedDate}</div>
                      <div>
                        매출:{" "}
                        {selectedRevenue.revenue
                          ? selectedRevenue.revenue.toLocaleString()
                          : 0}{" "}
                        원
                      </div>
                      <div>예약 : {selectedRevenue.reservationCnt || 0} 건</div>
                    </RevenueInfoWrapperStyled>
                  </RevenueInfoContainer>
                )}
              </CalendarInfoWrapper>
            </CalendarContainer>
          </LowerContanerStyled>
        </CalendarContainerStyled>
      </CalendarPageStyled>
    </>
  );
};

export default Calendar;
