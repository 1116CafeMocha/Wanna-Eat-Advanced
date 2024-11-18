import { useEffect, useState } from "react";
import { authClientInstance } from "@/utils/http-client.ts";
import {
  DashBoardStyled,
  DashBoardContainerStyled,
  ContentContainerStyled,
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
  RecordStyled,
  RecordHeaderStyled,
  RecordContentStyled,
  RecordContentWrapper,
  RecordTitleStyled,
  RecordValueStyled,
} from "./DashBoard.ts";
import WEColumn from "../components/WEColumn/WEColumn.tsx";
import Sidebar from "../components/Sidebar/Sidebar.tsx";

import SalesIcon from "@/assets/statistics/Icon-sales.svg";
import ReservationIcon from "@/assets/statistics/Icon-reservation.svg";
import CustomerIcon from "@/assets/statistics/Icon-customer.svg";
import Medal from "@/assets/statistics/icon-medal.svg";
import Ddabong from "@/assets/statistics/icon-ddabong.svg";
import Crown from "@/assets/statistics/icon-crown.svg";
import Fire from "@/assets/statistics/icon-fire.svg";
import Boy from "@/assets/statistics/icon-boy.svg";

interface DashboardStatistics {
  data: {
    hourStatistics: Record<string, number>;
    pastReservationCount: number;
    revenue: number;
    totalReservationCount: number;
    visitCount: number;
  };
}

const DashBoard = () => {
  const restaurantId = window.localStorage.getItem("restaurantId");

  useEffect(() => {
    authClientInstance
      .get<DashboardStatistics>(`/api/statistics/restaurants/today`)
      .then((response) => {
        const data = response.data.data;
        console.log("response: ", response);

        const hourStatisticsLabels = Object.keys(data.hourStatistics);
        const hourStatisticsSeries = Object.values(data.hourStatistics);

        setHourStatistics({
          categories: hourStatisticsLabels,
          series: [
            {
              name: "매출",
              data: hourStatisticsSeries,
            },
          ],
        });

        setPastReservationCount(data.pastReservationCount);
        setRevenue(data.revenue);
        setTotalReservationCount(data.totalReservationCount);
        setVisitCount(data.visitCount);
      })
      .catch((error) => {
        console.error("대시보드 요청 실패:", error);
      });
  }, []);

  const [hourStatistics, setHourStatistics] = useState<{
    categories: string[];
    series: { name: string; data: number[] }[];
  }>({
    categories: [],
    series: [],
  });

  const [pastReservationCount, setPastReservationCount] = useState<number>(0);
  const [revenue, setRevenue] = useState<number>(0);
  const [totalReservationCount, setTotalReservationCount] = useState<number>(0);
  const [visitCount, setVisitCount] = useState<number>(0);

  return (
    <>
      <Sidebar />
      <DashBoardStyled>
        <DashBoardContainerStyled>
          <ContentContainerStyled>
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
                    <ReportValueStyled>₩ {revenue}</ReportValueStyled>
                    <ReportChangeWrapperStyled>
                      {/* <ReportChangeValueStyled>↑ +12%</ReportChangeValueStyled>
                      <ReportChangeTextStyled>전일 대비</ReportChangeTextStyled> */}
                    </ReportChangeWrapperStyled>
                  </ReportContentStyled>
                </ReportContainerStyled>
                <ReportContainerStyled>
                  <ReportHeaderStyled>
                    <img src={ReservationIcon} />
                    <ReportTitleStyled>예약 수</ReportTitleStyled>
                  </ReportHeaderStyled>
                  <ReportContentStyled>
                    <ReportValueStyled>
                      {totalReservationCount} 건
                    </ReportValueStyled>
                    <ReportChangeWrapperStyled>
                      {/* <ReportChangeValueStyled>↑ +5%</ReportChangeValueStyled>
                      <ReportChangeTextStyled>전일 대비</ReportChangeTextStyled> */}
                    </ReportChangeWrapperStyled>
                  </ReportContentStyled>
                </ReportContainerStyled>
                <ReportContainerStyled>
                  <ReportHeaderStyled>
                    <img src={CustomerIcon} />
                    <ReportTitleStyled>방문자 수</ReportTitleStyled>
                  </ReportHeaderStyled>
                  <ReportContentStyled>
                    <ReportValueStyled>{visitCount} 명</ReportValueStyled>
                    <ReportChangeWrapperStyled>
                      {/* <ReportChangeValueStyled>↑ +2%</ReportChangeValueStyled>
                      <ReportChangeTextStyled>전일 대비</ReportChangeTextStyled> */}
                    </ReportChangeWrapperStyled>
                  </ReportContentStyled>
                </ReportContainerStyled>
              </ReportWrapperStyled>
            </DailyReportStyled>
            {restaurantId === "29" && (
              <RecordStyled>
                <RecordHeaderStyled>
                  우리 매장 기록
                  <img src={Medal} />
                </RecordHeaderStyled>
                <RecordContentStyled>
                  <img src={Ddabong} />
                  <RecordContentWrapper>
                    <RecordTitleStyled>서비스 도입일</RecordTitleStyled>
                    <RecordValueStyled>29 June 2021</RecordValueStyled>
                  </RecordContentWrapper>
                </RecordContentStyled>
                <RecordContentStyled>
                  <img src={Crown} />
                  <RecordContentWrapper>
                    <RecordTitleStyled>누적 손님 수</RecordTitleStyled>
                    <RecordValueStyled>600만 명</RecordValueStyled>
                  </RecordContentWrapper>
                </RecordContentStyled>
                <RecordContentStyled>
                  <img src={Fire} />
                  <RecordContentWrapper>
                    <RecordTitleStyled>일일 최고 매출액</RecordTitleStyled>
                    <RecordValueStyled>1500만 원</RecordValueStyled>
                  </RecordContentWrapper>
                </RecordContentStyled>
                <RecordContentStyled>
                  <img src={Boy} />
                  <RecordContentWrapper>
                    <RecordTitleStyled>남성 선호 식당</RecordTitleStyled>
                    <RecordValueStyled>
                      방문자의 99%가 남성이에요!
                    </RecordValueStyled>
                  </RecordContentWrapper>
                </RecordContentStyled>
              </RecordStyled>
            )}
            {restaurantId !== "29" && (
              <RecordStyled>
                <RecordHeaderStyled>
                  우리 매장 기록
                  <img src={Medal} />
                </RecordHeaderStyled>
                <RecordContentStyled>
                  <img src={Ddabong} />
                  <RecordContentWrapper>
                    <RecordTitleStyled>서비스 도입일</RecordTitleStyled>
                    <RecordValueStyled>
                      집계에 필요한 데이터가 부족해요.
                    </RecordValueStyled>
                  </RecordContentWrapper>
                </RecordContentStyled>
                <RecordContentStyled>
                  <img src={Crown} />
                  <RecordContentWrapper>
                    <RecordTitleStyled>누적 손님 수</RecordTitleStyled>
                    <RecordValueStyled>
                      집계에 필요한 데이터가 부족해요.
                    </RecordValueStyled>
                  </RecordContentWrapper>
                </RecordContentStyled>
                <RecordContentStyled>
                  <img src={Fire} />
                  <RecordContentWrapper>
                    <RecordTitleStyled>일일 최고 매출액</RecordTitleStyled>
                    <RecordValueStyled>
                      집계에 필요한 데이터가 부족해요.
                    </RecordValueStyled>
                  </RecordContentWrapper>
                </RecordContentStyled>
                <RecordContentStyled>
                  <img src={Boy} />
                  <RecordContentWrapper>
                    <RecordTitleStyled>선호 식당</RecordTitleStyled>
                    <RecordValueStyled>
                      집계에 필요한 데이터가 부족해요.
                    </RecordValueStyled>
                  </RecordContentWrapper>
                </RecordContentStyled>
              </RecordStyled>
            )}
          </ContentContainerStyled>
          <ContentContainerStyled>
            <DailyReportStyled>
              <TitleWrapperStyled>
                <TitleStyled>매장 이용 현황</TitleStyled>
                <SubTitleStyled>Overall Information</SubTitleStyled>
              </TitleWrapperStyled>
              {hourStatistics.categories.length > 0 &&
                hourStatistics.series.length > 0 && (
                  <WEColumn
                    categories={hourStatistics.categories}
                    series={hourStatistics.series}
                    isRevenue={true}
                  />
                )}
            </DailyReportStyled>
          </ContentContainerStyled>
        </DashBoardContainerStyled>
      </DashBoardStyled>
    </>
  );
};

export default DashBoard;
