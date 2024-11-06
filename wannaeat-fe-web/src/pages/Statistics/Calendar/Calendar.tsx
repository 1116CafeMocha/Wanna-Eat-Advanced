import { CalendarStyled } from "./Calendar.ts";

import Sidebar from "@/components/statistics/Sidebar.tsx";
const Calendar = () => {
  return (
    <CalendarStyled>
      <Sidebar />
      날짜별 매출 페이지입니다.
    </CalendarStyled>
  );
};

export default Calendar;
