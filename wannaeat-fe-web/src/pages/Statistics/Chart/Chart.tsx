import { useEffect, useState } from "react";
import { authClientInstance } from "@/utils/http-client.ts";

import {
  ChartStyled,
  ChartContainerStyled,
  ContentContainerStyled,
  DailyReportStyled,
  TitleWrapperStyled,
  TitleStyled,
  SubTitleStyled,
  ReportContainerStyled,
  ReportWrapperStyled,
  MenuListStyled,
} from "./Chart.ts";
import Sidebar from "../components/Sidebar/Sidebar.tsx";

import WEColumn from "../components/WEColumn/WEColumn.tsx";
import WEDonut from "../components/WEDonut/WEDonut.tsx";
import WEThinDonut from "../components/WEThinDonut/WEThinDonut.tsx";
import WEMenu from "../components/WEMenu/WEMenu.tsx";

// 더미데이터
import Hamburger from "@/assets/statistics/dummy/hamburger.jpg";
import Pizza from "@/assets/statistics/dummy/pizza.jpg";
import Ramen from "@/assets/statistics/dummy/ramen.jpg";
import Steak from "@/assets/statistics/dummy/steak.webp";
import Sushi from "@/assets/statistics/dummy/sushi.jpg";

interface MenuStatisticResponseDto {
  menuImage: string;
  menuName: string;
  orderCnt: number;
}

interface DashboardStatistics {
  data: {
    ageStatistics: Record<string, number>;
    genderStatics: Record<string, number>;
    reservationGroupStatistics: Record<string, number>;
    monthStatistics: Record<string, number>;
    dayStatistics: Record<string, number>;
    hourStatistics: Record<string, number>;
    revenues: Record<string, number>;
    topMenuStatistics: MenuStatisticResponseDto[];
    bottomMenuStatistics: MenuStatisticResponseDto[];
    menuTotalSales: number;
  };
}

interface MenuStatistic {
  url: string | null;
  label: string;
  numberOfOrders: number;
}

const Chart = () => {
  useEffect(() => {
    authClientInstance
      .get<DashboardStatistics>(`/api/statistics/restaurants/web`)
      .then((response) => {
        const data = response.data.data;
        console.log("response: ", response);
        console.log(data);

        const ageLabels = Object.keys(data.ageStatistics);
        const ageSeries = Object.values(data.ageStatistics);

        const genderLabels = Object.keys(data.genderStatics);
        const genderSeries = Object.values(data.genderStatics);

        const groupLabels = Object.keys(data.reservationGroupStatistics).map(
          (label) => (label === "0" ? "기타" : label)
        );
        const groupSeries = Object.values(data.reservationGroupStatistics);

        const monthLabels = Object.keys(data.monthStatistics).map(
          (month) => `${month}월`
        );

        const monthSeries = Object.values(data.monthStatistics);

        const dayLabels = Object.keys(data.dayStatistics);
        const daySeries = Object.values(data.dayStatistics);

        const hourLabels = Object.keys(data.hourStatistics);
        const hourSeries = Object.values(data.hourStatistics);

        const revenueLabels = Object.keys(data.revenues);
        const revenueSeries = Object.values(data.revenues);

        const topMenus = data.topMenuStatistics.map((menu) => ({
          url: menu.menuImage,
          label: menu.menuName,
          numberOfOrders: menu.orderCnt,
        }));

        const bottomMenus = data.bottomMenuStatistics.map((menu) => ({
          url: menu.menuImage,
          label: menu.menuName,
          numberOfOrders: menu.orderCnt,
        }));

        setAgeStatistics({ labels: ageLabels, series: ageSeries });
        setGenderStatics({ labels: genderLabels, series: genderSeries });
        setReservationGroupStatistics({
          labels: groupLabels,
          series: groupSeries,
        });
        setMonthStatistics({ labels: monthLabels, series: monthSeries });
        setDayStatistics({ labels: dayLabels, series: daySeries });
        setHourStatistics({ labels: hourLabels, series: hourSeries });
        setRevenues({
          categories: revenueLabels,
          series: [
            {
              name: "매출",
              data: revenueSeries,
            },
          ],
        });
        setMenuTotalSales(data.menuTotalSales);

        console.log("revenues: ", revenues);
        setTopMenuStatistics(topMenus);
        setBottomMenuStatistics(bottomMenus);
      })
      .catch((error) => {
        console.error("통계 메인페이지 요청 실패:", error);
      });
  }, []);

  const [ageStatistics, setAgeStatistics] = useState<{
    labels: string[];
    series: number[];
  }>({
    labels: [],
    series: [],
  });
  const [genderStatics, setGenderStatics] = useState<{
    labels: string[];
    series: number[];
  }>({
    labels: [],
    series: [],
  });
  const [reservationGroupStatistics, setReservationGroupStatistics] = useState<{
    labels: string[];
    series: number[];
  }>({
    labels: [],
    series: [],
  });
  const [monthStatistics, setMonthStatistics] = useState<{
    labels: string[];
    series: number[];
  }>({
    labels: [],
    series: [],
  });
  const [dayStatistics, setDayStatistics] = useState<{
    labels: string[];
    series: number[];
  }>({
    labels: [],
    series: [],
  });
  const [hourStatistics, setHourStatistics] = useState<{
    labels: string[];
    series: number[];
  }>({
    labels: [],
    series: [],
  });
  const [revenues, setRevenues] = useState<{
    categories: string[];
    series: { name: string; data: number[] }[];
  }>({
    categories: [],
    series: [],
  });
  const [topMenuStatistics, setTopMenuStatistics] = useState<MenuStatistic[]>(
    []
  );
  const [bottomMenuStatistics, setBottomMenuStatistics] = useState<
    MenuStatistic[]
  >([]);

  const [menuTotalSales, setMenuTotalSales] = useState<number>(0);

  const genderCountColors = ["#8ED1FF", "#FFCDEA"];

  useEffect(() => {
    console.log("revenues: ", console.log("revenues: ", revenues));
  }, [revenues]);

  return (
    <>
      <Sidebar />
      <ChartStyled>
        <ChartContainerStyled>
          <ContentContainerStyled>
            <DailyReportStyled>
              <TitleWrapperStyled>
                <TitleStyled>피크타임 분석</TitleStyled>
                <SubTitleStyled>Peak time analysis </SubTitleStyled>
              </TitleWrapperStyled>
              <ReportWrapperStyled>
                <ReportContainerStyled>
                  <WEDonut
                    labels={monthStatistics.labels}
                    series={monthStatistics.series}
                  />
                  <div>월</div>
                </ReportContainerStyled>
                <ReportContainerStyled>
                  <WEDonut
                    labels={dayStatistics.labels}
                    series={dayStatistics.series}
                  />
                  <div>요일</div>
                </ReportContainerStyled>
                <ReportContainerStyled>
                  <WEDonut
                    labels={hourStatistics.labels}
                    series={hourStatistics.series}
                    type="time"
                  />
                  <div>시간</div>
                </ReportContainerStyled>
              </ReportWrapperStyled>
            </DailyReportStyled>
            <DailyReportStyled>
              <TitleWrapperStyled>
                <TitleStyled>고객 분석</TitleStyled>
                <SubTitleStyled>Customer Analysis</SubTitleStyled>
              </TitleWrapperStyled>
              <ReportWrapperStyled>
                <ReportContainerStyled>
                  <WEThinDonut
                    labels={genderStatics.labels}
                    series={genderStatics.series}
                    type={"gender"}
                    colors={genderCountColors}
                  />
                  <div>성별</div>
                </ReportContainerStyled>
                <ReportContainerStyled>
                  <WEDonut
                    labels={ageStatistics.labels}
                    series={ageStatistics.series}
                  />
                  <div>연령</div>
                </ReportContainerStyled>
                <ReportContainerStyled>
                  <WEDonut
                    type={"group"}
                    labels={reservationGroupStatistics.labels}
                    series={reservationGroupStatistics.series}
                  />
                  <div>예약 인원</div>
                </ReportContainerStyled>
              </ReportWrapperStyled>
            </DailyReportStyled>
          </ContentContainerStyled>
          <ContentContainerStyled>
            <DailyReportStyled>
              <TitleWrapperStyled>
                <TitleStyled>일 매출 현황</TitleStyled>
                <SubTitleStyled>daily sales status</SubTitleStyled>
              </TitleWrapperStyled>
              {revenues.categories.length > 0 && revenues.series.length > 0 && (
                <WEColumn
                  categories={revenues.categories}
                  series={revenues.series}
                  isRevenue={true}
                />
              )}
            </DailyReportStyled>
            <MenuListStyled>
              <TitleWrapperStyled>
                <TitleStyled>인기 메뉴</TitleStyled>
                <SubTitleStyled>Best-selling dishes</SubTitleStyled>
              </TitleWrapperStyled>
              <WEMenu
                images={topMenuStatistics}
                menuTotalSales={menuTotalSales}
              />
            </MenuListStyled>
            <MenuListStyled>
              <TitleWrapperStyled>
                <TitleStyled>비인기 메뉴</TitleStyled>
                <SubTitleStyled>Least-selling dishes</SubTitleStyled>
              </TitleWrapperStyled>
              <WEMenu
                images={bottomMenuStatistics}
                isBottom={true}
                menuTotalSales={menuTotalSales}
              />
            </MenuListStyled>
          </ContentContainerStyled>
        </ChartContainerStyled>
      </ChartStyled>
    </>
  );
};

export default Chart;
