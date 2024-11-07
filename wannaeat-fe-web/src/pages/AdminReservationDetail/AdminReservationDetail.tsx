import Calendar from "@/assets/reservation/calendar.svg";
import Clock from "@/assets/reservation/clock.svg";
import Headcount from "@/assets/reservation/headcount.svg";
import PaymentStatus from "@/assets/reservation/paymentStatus.svg";
import ReservationPerson from "@/assets/reservation/reservationPerson.svg";
import Table from "@/assets/reservation/table.svg";
// import CalendarWhite from "@/assets/reservation/calendar-white.svg";
// import ClockWhite from "@/assets/reservation/clock-white.svg";
// import HeadcountWhite from "@/assets/reservation/headcount-white.svg";
// import PaymentStatusWhite from "@/assets/reservation/paymentStatus-white.svg";
// import ReservationPersonWhite from "@/assets/reservation/reservationPerson-white.svg";
// import TableWhite from "@/assets/reservation/table-white.svg";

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
} from "./AdminReservationDetail.ts";

const AdminReservationDetail = () => {
  const reservationDetails = {
    date: "11월 05일 (월)",
    startTime: "18:00",
    endTime: "19:00",
    headcount: 4,
    paymentStatus: "완료",
    person: "김철수",
    table: "5번",
  };

  const menuItems = [
    { name: "참스테이크", quantity: 1 },
    { name: "토마토해산물리조또", quantity: 1 },
    { name: "알리오올리오", quantity: 1 },
    { name: "토마토파스타", quantity: 1 },
  ];

  return (
    <DetailContainer>
      <LeftSection>
        <DetailTitle>예약 내역</DetailTitle>
        <ItemContainer>
          <DetailItem>
            <IconWrapper>
              <img src={Calendar} alt="Calendar Icon" />
            </IconWrapper>
            <DetailText>일자</DetailText>
            <DetailText>{reservationDetails.date}</DetailText>
          </DetailItem>
          <DetailItem>
            <IconWrapper>
              <img src={Clock} alt="Clock Icon" />
            </IconWrapper>
            <DetailText>시간</DetailText>
            <DetailText>
              {reservationDetails.startTime}~{reservationDetails.endTime}
            </DetailText>
          </DetailItem>
          <DetailItem>
            <IconWrapper>
              <img src={Headcount} alt="Headcount Icon" />
            </IconWrapper>
            <DetailText>인원 수</DetailText>
            <DetailText>{reservationDetails.headcount}명</DetailText>
          </DetailItem>
        </ItemContainer>
        <ItemContainer>
          <DetailItem>
            <IconWrapper>
              <img src={Table} alt="Table Icon" />
            </IconWrapper>
            <DetailText>테이블</DetailText>
            <DetailText>{reservationDetails.table}</DetailText>
          </DetailItem>
          <DetailItem>
            <IconWrapper>
              <img src={ReservationPerson} alt="Reservation Person Icon" />
            </IconWrapper>
            <DetailText>예약자</DetailText>
            <DetailText>{reservationDetails.person}</DetailText>
          </DetailItem>
          <DetailItem>
            <IconWrapper>
              <img src={PaymentStatus} alt="Payment Status Icon" />
            </IconWrapper>
            <DetailText>결제 현황</DetailText>
            <DetailText>{reservationDetails.paymentStatus}</DetailText>
          </DetailItem>
        </ItemContainer>
      </LeftSection>
      {/* <RightSection>
        <MenuTitle>주문 메뉴</MenuTitle>
        <TabContainer>
          <Tab active>서빙 전</Tab>
          <Tab>서빙 완료</Tab>
          <Tab>전체 서빙 완료</Tab>
        </TabContainer>
        <MenuList>
          {menuItems.map((item, index) => (
            <MenuItem key={index}>
              <span>{item.name}</span>
              <QuantityControl>
                <QuantityButton>-</QuantityButton>
                <span>{item.quantity}</span>
                <QuantityButton>+</QuantityButton>
              </QuantityControl>
              <input type="checkbox" />
            </MenuItem>
          ))}
        </MenuList>
      </RightSection> */}
    </DetailContainer>
  );
};

export default AdminReservationDetail;
