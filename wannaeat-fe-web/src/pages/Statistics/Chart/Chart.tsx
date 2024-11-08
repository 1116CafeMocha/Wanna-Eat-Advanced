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
  MenuListStyled,
} from "./Chart.ts";
import Sidebar from "../Components/Sidebar/Sidebar.tsx";

import WEColumn from "../Components/WEColumn/WEColumn.tsx";
import WEDonut from "../Components/WEDonut/WEDonut.tsx";
import WEMenu from "../Components/WEMenu/WEMenu.tsx";
import Hamburger from "@/assets/statistics/dummy/hamburger.jpg";
import Pizza from "@/assets/statistics/dummy/pizza.jpg";
import Ramen from "@/assets/statistics/dummy/ramen.jpg";
import Steak from "@/assets/statistics/dummy/steak.webp";
import Sushi from "@/assets/statistics/dummy/sushi.jpg";

const Chart = () => {
  const categories = [
    "00",
    "01",
    "02",
    "03",
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
  ];
  const series = [
    {
      name: "이용 건 수",
      data: [
        10, 12, 8, 5, 4, 3, 5, 9, 15, 20, 25, 30, 28, 26, 24, 22, 21, 25, 30,
        35, 57, 36, 34, 31,
      ],
    },
  ];

  const monthData = {
    labels: ["1", "3", "6", "8", "12"],
    series: [30, 20, 25, 15, 10],
  };

  const dayData = {
    labels: ["월", "수", "금", "토", "일"],
    series: [15, 25, 35, 10, 15],
  };

  const hourData = {
    labels: ["09", "12", "15", "18", "21"],
    series: [10, 25, 30, 20, 15],
  };

  const bestMenu = [
    {
      url: Sushi,
      label: "연어초밥",
      numberOfOrders: 27,
    },
    {
      url: Ramen,
      label: "돈코츠라멘",
      numberOfOrders: 15,
    },
    {
      url: Hamburger,
      label: "불고기버거",
      numberOfOrders: 11,
    },
  ];

  const worstMenu = [
    {
      url: Hamburger,
      label: "새우버거",
      numberOfOrders: 2,
    },
    {
      url: Pizza,
      label: "포테이토피자",
      numberOfOrders: 2.5,
    },
    {
      url: Steak,
      label: "티본스테이크",
      numberOfOrders: 5,
    },
  ];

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
                    labels={monthData.labels}
                    series={monthData.series}
                  />
                  <div>월</div>
                </ReportContainerStyled>
                <ReportContainerStyled>
                  <WEDonut labels={dayData.labels} series={dayData.series} />
                  <div>요일</div>
                </ReportContainerStyled>
                <ReportContainerStyled>
                  <WEDonut labels={hourData.labels} series={hourData.series} />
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
                  <WEDonut
                    labels={monthData.labels}
                    series={monthData.series}
                  />
                  <div></div>
                </ReportContainerStyled>
                <ReportContainerStyled>
                  <WEDonut labels={dayData.labels} series={dayData.series} />
                  <div></div>
                </ReportContainerStyled>
                <ReportContainerStyled>
                  <WEDonut labels={hourData.labels} series={hourData.series} />
                  <div></div>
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
              <WEColumn
                categories={categories}
                series={series}
                isRevenue={true}
              />
            </DailyReportStyled>
            <MenuListStyled>
              <TitleWrapperStyled>
                <TitleStyled>인기 메뉴</TitleStyled>
                <SubTitleStyled>Best-selling dishes</SubTitleStyled>
              </TitleWrapperStyled>
              <WEMenu images={bestMenu} />
            </MenuListStyled>
            <MenuListStyled>
              <TitleWrapperStyled>
                <TitleStyled>비인기 메뉴</TitleStyled>
                <SubTitleStyled>Least-selling dishes</SubTitleStyled>
              </TitleWrapperStyled>
              <WEMenu images={worstMenu} />
            </MenuListStyled>
          </ContentContainerStyled>
        </ChartContainerStyled>
      </ChartStyled>
    </>
  );
};

export default Chart;
