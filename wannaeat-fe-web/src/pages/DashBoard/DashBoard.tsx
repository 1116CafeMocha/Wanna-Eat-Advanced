import { DashBoardStyled, DashBoardContainerStyled } from "./DashBoard.ts";
import Sidebar from "@/components/statistics/Sidebar.tsx";

const DashBoard = () => {
  return (
    <DashBoardStyled>
      <Sidebar />
      <DashBoardContainerStyled>
        <div></div>
        <div>사업자 통계 대시보드입니다</div>
      </DashBoardContainerStyled>
    </DashBoardStyled>
  );
};

export default DashBoard;
