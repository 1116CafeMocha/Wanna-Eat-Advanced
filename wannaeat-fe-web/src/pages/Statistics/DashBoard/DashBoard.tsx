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
import WEColumn from "../Components/WEColumn/WEColumn.tsx";
import Sidebar from "../Components/Sidebar/Sidebar.tsx";
import SalesIcon from "@/assets/statistics/Icon-sales.svg";
import ReservationIcon from "@/assets/statistics/Icon-reservation.svg";
import CustomerIcon from "@/assets/statistics/Icon-customer.svg";

const DashBoard = () => {
  const categories = [
    "00시",
    "01시",
    "02시",
    "03시",
    "04시",
    "05시",
    "06시",
    "07시",
    "08시",
    "09시",
    "10시",
    "11시",
    "12시",
    "13시",
    "14시",
    "15시",
    "16시",
    "17시",
    "18시",
    "19시",
    "20시",
    "21시",
    "22시",
    "23시",
  ];
  const series = [
    {
      name: "이용 건 수",
      data: [
        10, 12, 8, 5, 4, 3, 5, 9, 15, 20, 25, 30, 28, 26, 24, 22, 21, 25, 30,
        35, 57, 36, 34, 30,
      ],
    },
  ];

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
              <WEColumn
                categories={categories}
                series={series}
                isRevenue={true}
              />
            </DailyReportStyled>
          </>
        </DashBoardContainerStyled>
      </DashBoardStyled>
    </>
  );
};

export default DashBoard;
