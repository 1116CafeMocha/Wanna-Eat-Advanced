import { DashBoardStyled, DashBoardContainerStyled } from "./DashBoard.ts";
import BlankSpaceForHeader from "@/components/common/BlankSpaceForHeader.tsx";
import Sidebar from "@/components/statistics/Sidebar.tsx";

const DashBoard = () => {
  return (
    <DashBoardStyled>
      <Sidebar />
      <DashBoardContainerStyled>
        <BlankSpaceForHeader />
        <div>
          ㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋㅋ
        </div>
      </DashBoardContainerStyled>
    </DashBoardStyled>
  );
};

export default DashBoard;
