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
} from "./Calendar.ts";

import Sidebar from "../components/Sidebar/Sidebar.tsx";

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
  [key: string]: RevenueDetails; // 날짜별 매출 및 예약 수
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

      setStatistics(data);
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

  // 달력의 각 날짜에 들어갈 content
  const addContent = (props: any) => {
    const { date, view } = props;
    // 캘린더 뷰가 month일 때만 내용 추가
    if (view === "month") {
      const contents = [];

      const formattedDate = moment(date).format("YYYY-MM-DD"); // 로컬 시간대 기준으로 변환
      const revenueData = statistics.revenues[formattedDate]; // 해당 날짜의 매출 데이터 가져오기

      if (revenueData) {
        contents.push(
          <CircleWrapper key={formattedDate}>
            <CountText>{revenueData.revenue.toLocaleString()} 원</CountText>
          </CircleWrapper>
        );
      }

      // contents 배열을 반환하여 렌더링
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
            <ChartContainer></ChartContainer>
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
