import {
  DashBoardStyled,
  DashBoardContainerStyled,
  DailyReportStyled,
  TitleWrapperStyled,
  TitleStyled,
  SubTitleStyled,
} from "./DashBoard.ts";
import Sidebar from "@/components/statistics/Sidebar.tsx";
import SalesIcon from "@/assets/statistics/Icon-sales.svg";
import ReservationIcon from "@/assets/statistics/Icon-reservation.svg";
import CustomerIcon from "@/assets/statistics/Icon-customer.svg";

const DashBoard = () => {
  return (
    <>
      <Sidebar />
      <DashBoardStyled>
        <DashBoardContainerStyled>
          <>
            <DailyReportStyled>
              <TitleWrapperStyled>
                <TitleStyled>금일 매장 현황</TitleStyled>
                <SubTitleStyled>Daily Report</SubTitleStyled>
              </TitleWrapperStyled>
            </DailyReportStyled>
            <div></div>
          </>
          <>
            <DailyReportStyled>
              <TitleWrapperStyled>
                <TitleStyled>매장 이용 현황</TitleStyled>
                <SubTitleStyled>Overall Information</SubTitleStyled>
              </TitleWrapperStyled>
            </DailyReportStyled>
          </>
        </DashBoardContainerStyled>
      </DashBoardStyled>
    </>
  );
};

export default DashBoard;
