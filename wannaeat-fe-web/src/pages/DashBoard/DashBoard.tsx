import { DashBoardStyled, DashBoardContainerStyled } from "./DashBoard.ts";
import Sidebar from "@/components/statistics/Sidebar.tsx";

const DashBoard = () => {
  return (
    <DashBoardStyled>
      <Sidebar />
      <DashBoardContainerStyled>
        <div></div>
        <div>
          ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ
        </div>
      </DashBoardContainerStyled>
    </DashBoardStyled>
  );
};

export default DashBoard;
