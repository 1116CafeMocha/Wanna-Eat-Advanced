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

const Chart = () => {
  // 더미데이터
  const categories = ["04", "05", "06", "07", "08"];
  const series = [
    {
      name: "일 매출",
      data: [15, 20, 25, 30, 28],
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

  const genderData = {
    labels: ["남성", "여성"],
    series: [85, 15],
  };

  const guestCountColors = [
    "#FF8D60",
    "#D7C4F2",
    "#B9F6CA",
    "#FFE59D",
    "#FFD6A5",
  ];

  const genderCountColors = ["#8ED1FF", "#FFCDEA"];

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
                  <WEThinDonut
                    labels={genderData.labels}
                    series={genderData.series}
                    type={"gender"}
                    colors={genderCountColors}
                  />
                  <div></div>
                </ReportContainerStyled>
                <ReportContainerStyled>
                  <WEThinDonut
                    labels={dayData.labels}
                    series={dayData.series}
                  />
                  <div></div>
                </ReportContainerStyled>
                <ReportContainerStyled>
                  <WEThinDonut
                    labels={hourData.labels}
                    series={hourData.series}
                    colors={guestCountColors}
                  />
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
