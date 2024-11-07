import {
  DashBoardStyled,
  DashBoardContainerStyled,
  DailyReportStyled,
  TitleWrapperStyled,
  TitleStyled,
  SubTitleStyled,
  ReportContainerStyled,
  ReportWrapperStyled,
  ReportHeaderStyled,
  ReportTitleStyled,
  ReportContentStyled,
  ReportValueStyled,
  ReportChangeWrapperStyled,
  ReportChangeValueStyled,
  ReportChangeTextStyled,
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
              <ReportWrapperStyled>
                <ReportContainerStyled>
                  <ReportHeaderStyled>
                    <img src={SalesIcon} />
                    <ReportTitleStyled>총 매출</ReportTitleStyled>
                  </ReportHeaderStyled>
                  <ReportContentStyled>
                    <ReportValueStyled>₩ 513,068,000</ReportValueStyled>
                    <ReportChangeWrapperStyled>
                      <ReportChangeValueStyled>↑ +12%</ReportChangeValueStyled>
                      <ReportChangeTextStyled>
                        on this week
                      </ReportChangeTextStyled>
                    </ReportChangeWrapperStyled>
                  </ReportContentStyled>
                </ReportContainerStyled>
                <ReportContainerStyled>
                  <ReportHeaderStyled>
                    <img src={ReservationIcon} />
                    <ReportTitleStyled>예약 수</ReportTitleStyled>
                  </ReportHeaderStyled>
                  <ReportContentStyled>
                    <ReportValueStyled>569,230</ReportValueStyled>
                    <ReportChangeWrapperStyled>
                      <ReportChangeValueStyled>↑ +5%</ReportChangeValueStyled>
                      <ReportChangeTextStyled>
                        on this week
                      </ReportChangeTextStyled>
                    </ReportChangeWrapperStyled>
                  </ReportContentStyled>
                </ReportContainerStyled>
                <ReportContainerStyled>
                  <ReportHeaderStyled>
                    <img src={CustomerIcon} />
                    <ReportTitleStyled>방문자 수</ReportTitleStyled>
                  </ReportHeaderStyled>
                  <ReportContentStyled>
                    <ReportValueStyled>350,745</ReportValueStyled>
                    <ReportChangeWrapperStyled>
                      <ReportChangeValueStyled>↑ +2%</ReportChangeValueStyled>
                      <ReportChangeTextStyled>
                        on this week
                      </ReportChangeTextStyled>
                    </ReportChangeWrapperStyled>
                  </ReportContentStyled>
                </ReportContainerStyled>
              </ReportWrapperStyled>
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
