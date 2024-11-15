import { useEffect } from "react";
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

import { selectLogin } from "@/stores/loginSlice.ts";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import SalesIcon from "@/assets/statistics/Icon-sales.svg";
import ReservationIcon from "@/assets/statistics/Icon-reservation.svg";
import CustomerIcon from "@/assets/statistics/Icon-customer.svg";
import Medal from "@/assets/statistics/icon-medal.svg";
import Ddabong from "@/assets/statistics/icon-ddabong.svg";
import Crown from "@/assets/statistics/icon-crown.svg";
import Fire from "@/assets/statistics/icon-fire.svg";
import Boy from "@/assets/statistics/icon-boy.svg";

const DashBoard = () => {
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

  const isLogin = useSelector(selectLogin);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLogin) {
      alert("로그인이 필요합니다!!");
      navigate("/login");
    }
  }, []);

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
                    <ReportValueStyled>₩ 513,068,000</ReportValueStyled>
                    <ReportChangeWrapperStyled>
                      <ReportChangeValueStyled>↑ +12%</ReportChangeValueStyled>
                      <ReportChangeTextStyled>전일 대비</ReportChangeTextStyled>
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
                      <ReportChangeTextStyled>전일 대비</ReportChangeTextStyled>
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
                      <ReportChangeTextStyled>전일 대비</ReportChangeTextStyled>
                    </ReportChangeWrapperStyled>
                  </ReportContentStyled>
                </ReportContainerStyled>
              </ReportWrapperStyled>
            </DailyReportStyled>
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
                  <RecordValueStyled>1000만 명</RecordValueStyled>
                </RecordContentWrapper>
              </RecordContentStyled>
              <RecordContentStyled>
                <img src={Fire} />
                <RecordContentWrapper>
                  <RecordTitleStyled>일일 최고 매출액</RecordTitleStyled>
                  <RecordValueStyled>100억 원</RecordValueStyled>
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
          </ContentContainerStyled>
          <ContentContainerStyled>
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
          </ContentContainerStyled>
        </DashBoardContainerStyled>
      </DashBoardStyled>
    </>
  );
};

export default DashBoard;
