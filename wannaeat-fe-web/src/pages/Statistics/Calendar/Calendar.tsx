import { CalendarStyled, CalendarContainerStyled } from "./Calendar.ts";

import Sidebar from "@/components/statistics/Sidebar.tsx";
const Calendar = () => {
  return (
    <>
      <Sidebar />
      <CalendarStyled>
        <CalendarContainerStyled>
          날짜별 매출 페이지입니다.
        </CalendarContainerStyled>
      </CalendarStyled>
    </>
  );
};

export default Calendar;
