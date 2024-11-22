import Calendar from "@/assets/reservation/calendar.svg";
import Clock from "@/assets/reservation/clock.svg";
import Headcount from "@/assets/reservation/headcount.svg";
import PaymentStatus from "@/assets/reservation/paymentStatus.svg";
import ReservationPerson from "@/assets/reservation/reservationPerson.svg";
import Table from "@/assets/reservation/table.svg";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  getBusinessReservationDetails,
  serveOrders,
} from "@/api/reservation/reservation.ts";
import {
  DetailContainer,
  DetailTitle,
  ItemContainer,
  DetailItem,
  IconWrapper,
  DetailText,
  LeftSection,
  RightSection,
  MenuTitle,
  MenuList,
  MenuItem,
  QuantityControl,
  QuantityButton,
  TabContainerWrapper,
  RowContainer,
  ButtonContainer,
  ActionButton,
} from "./AdminReservationDetail.ts";

export interface OrderServeResponseDto {
  allPaymentsCompleted: boolean;
  reservationMenuList: ReservationMenuResponseDto[];
}

export interface ReservationMenuResponseDto {
  menuName: string;
  notServedCnt: number;
  servedCnt: number;
  orderIdList: number[];
}

interface ReservationMenu {
  menuName: string;
  notServedCnt: number;
  servedCnt: number;
  orderIdList: number[];
}

interface ReservationDetails {
  reservationDate: string;
  reservationStartTime: string;
  reservationEndTime: string;
  memberCnt: number;
  memberName: string;
  allPaymentsCompleted: boolean;
  tableList: number[];
  reservationMenuList: ReservationMenu[];
}

const AdminReservationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const reservationId = id ? Number(id) : 0;
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ["서빙 전", "서빙 완료"];
  const [reservationDetails, setReservationDetails] =
    useState<ReservationDetails | null>(null);
  const [serveCounts, setServeCounts] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    const fetchReservationDetails = async () => {
      try {
        const data = await getBusinessReservationDetails(reservationId);
        setReservationDetails(data);
        setServeCounts(
          data.reservationMenuList.reduce(
            (acc: { [key: string]: number }, item: ReservationMenu) => {
              acc[item.menuName] = 0;
              return acc;
            },
            {}
          )
        );
      } catch (error) {
        console.error("Failed to fetch reservation details:", error);
      }
    };
    fetchReservationDetails();
  }, [reservationId]);

  const handleIncrement = (menuName: string, maxCount: number) => {
    setServeCounts((prev) => ({
      ...prev,
      [menuName]: Math.min((prev[menuName] || 0) + 1, maxCount),
    }));
  };

  const handleDecrement = (menuName: string) => {
    setServeCounts((prev) => ({
      ...prev,
      [menuName]: Math.max((prev[menuName] || 0) - 1, 0),
    }));
  };

  const handleReset = () => {
    if (reservationDetails) {
      setServeCounts(
        reservationDetails.reservationMenuList.reduce(
          (acc: { [key: string]: number }, item: ReservationMenu) => {
            acc[item.menuName] = 0;
            return acc;
          },
          {}
        )
      );
    }
  };

  const handleSelectAll = () => {
    if (reservationDetails) {
      setServeCounts(
        reservationDetails.reservationMenuList.reduce(
          (acc: { [key: string]: number }, item: ReservationMenu) => {
            acc[item.menuName] = item.notServedCnt;
            return acc;
          },
          {}
        )
      );
    }
  };

  const handleServeComplete = async () => {
    if (!reservationDetails) return;

    const servedOrderIds: number[] = [];
    reservationDetails.reservationMenuList.forEach((item: ReservationMenu) => {
      const serveCount = serveCounts[item.menuName] || 0;
      servedOrderIds.push(...item.orderIdList.slice(0, serveCount));
    });

    try {
      const response: OrderServeResponseDto = await serveOrders(
        reservationId,
        servedOrderIds
      );

      setReservationDetails((prevDetails) => {
        if (!prevDetails) return null;

        return {
          ...prevDetails,
          allPaymentsCompleted: response.allPaymentsCompleted,
          reservationMenuList: response.reservationMenuList,
        };
      });

      setServeCounts(
        response.reservationMenuList.reduce(
          (
            acc: { [key: string]: number },
            item: ReservationMenuResponseDto
          ) => {
            acc[item.menuName] = 0;
            return acc;
          },
          {}
        )
      );

      console.log("서빙 완료 후 상태가 업데이트되었습니다.");
    } catch (error) {
      console.error("서빙 처리 중 오류가 발생했습니다:", error);
    }
  };

  if (!reservationDetails) {
    return <p>Loading...</p>;
  }

  return (
    <DetailContainer>
      <LeftSection>
        <RowContainer>
          <ItemContainer>
            <DetailItem>
              <IconWrapper>
                <img src={Calendar} alt="Calendar Icon" />
              </IconWrapper>
              <DetailText>일자</DetailText>
              <DetailText>{reservationDetails.reservationDate}</DetailText>
            </DetailItem>
            <DetailItem>
              <IconWrapper>
                <img src={Clock} alt="Clock Icon" />
              </IconWrapper>
              <DetailText>시간</DetailText>
              <DetailText>
                {reservationDetails.reservationStartTime}~
                {reservationDetails.reservationEndTime}
              </DetailText>
            </DetailItem>
            <DetailItem>
              <IconWrapper>
                <img src={Headcount} alt="Headcount Icon" />
              </IconWrapper>
              <DetailText>인원 수</DetailText>
              <DetailText>{reservationDetails.memberCnt}명</DetailText>
            </DetailItem>
          </ItemContainer>

          <ItemContainer>
            <DetailItem>
              <IconWrapper>
                <img src={Table} alt="Table Icon" />
              </IconWrapper>
              <DetailText>테이블</DetailText>
              <DetailText>
                {reservationDetails.tableList.join(", ")}번
              </DetailText>
            </DetailItem>
            <DetailItem>
              <IconWrapper>
                <img src={ReservationPerson} alt="Reservation Person Icon" />
              </IconWrapper>
              <DetailText>예약자</DetailText>
              <DetailText>{reservationDetails.memberName}</DetailText>
            </DetailItem>
            <DetailItem>
              <IconWrapper>
                <img src={PaymentStatus} alt="Payment Status Icon" />
              </IconWrapper>
              <DetailText>결제 현황</DetailText>
              <DetailText>
                {reservationDetails.allPaymentsCompleted ? "완료" : "미완료"}
              </DetailText>
            </DetailItem>
          </ItemContainer>
        </RowContainer>
      </LeftSection>

      <RightSection>
        <MenuTitle>주문 메뉴</MenuTitle>
        <TabContainerWrapper>
          {tabs.map((tab, index) => (
            <span
              key={index}
              onClick={() => setActiveTab(index)}
              style={{
                marginLeft: "10px",
                color: "#FF6528",
                fontSize: activeTab === index ? "25px" : "20px",
                fontWeight: activeTab === index ? "bold" : "normal",
                cursor: "pointer",
                padding: "8px 12px",
                borderBottom:
                  activeTab === index ? "2px solid #FF6528" : "none",
              }}
            >
              {tab}
            </span>
          ))}
        </TabContainerWrapper>

        <MenuList>
          {reservationDetails.reservationMenuList
            .filter((item: ReservationMenu) =>
              activeTab === 0 ? item.notServedCnt > 0 : item.servedCnt > 0
            )
            .map((item: ReservationMenu) => (
              <MenuItem key={item.menuName}>
                <span
                  style={{
                    whiteSpace: "nowrap",
                    fontSize: "18px",
                    fontWeight: "bold",
                  }}
                >
                  {item.menuName}{" "}
                  {activeTab === 0 ? `${item.notServedCnt}개` : ""}
                </span>

                {activeTab === 0 ? (
                  <QuantityControl>
                    <QuantityButton
                      onClick={() => handleDecrement(item.menuName)}
                    >
                      -
                    </QuantityButton>
                    {serveCounts[item.menuName] || 0} 개
                    <QuantityButton
                      onClick={() =>
                        handleIncrement(item.menuName, item.notServedCnt)
                      }
                    >
                      +
                    </QuantityButton>
                  </QuantityControl>
                ) : (
                  <span
                    style={{
                      fontSize: "18px",
                      marginLeft: "auto",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {item.servedCnt}개
                  </span>
                )}
              </MenuItem>
            ))}
        </MenuList>

        {activeTab === 0 && (
          <ButtonContainer>
            <ActionButton onClick={handleReset}>초기화</ActionButton>
            <ActionButton onClick={handleSelectAll}>모두 선택</ActionButton>
            <ActionButton onClick={handleServeComplete}>서빙 완료</ActionButton>
          </ButtonContainer>
        )}
      </RightSection>
    </DetailContainer>
  );
};

export default AdminReservationDetail;
