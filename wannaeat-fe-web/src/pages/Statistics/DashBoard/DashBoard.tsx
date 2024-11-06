import {
  DashBoardStyled,
  DashBoardContainerStyled,
  DailyReportStyled,
} from "./DashBoard.ts";
import Sidebar from "@/components/statistics/Sidebar.tsx";

const DashBoard = () => {
  return (
    <DashBoardStyled>
      <Sidebar />
      <DashBoardContainerStyled>
        <>
          <DailyReportStyled></DailyReportStyled>
          <div></div>
        </>
        <></>
      </DashBoardContainerStyled>
    </DashBoardStyled>
  );
};

export default DashBoard;
