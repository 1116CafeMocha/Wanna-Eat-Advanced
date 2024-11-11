import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  RestaurantSeatContainer,
  RestaurantSeatInfoContainer,
  RestaurantSeatDetailContainer,
  RestaurantDecoreateButton,
  RestaurantDecorateButton,
  RestaurantSeatInfoWrapper,
  RestaurantTableNumberInfo,
  RestaurantTableInfoHr,
  ReservationInfoTitle,
  TableInfoWrapper,
  ReservationDetailContainer,
  ReservationDetail,
  ReservationDetailImage,
  PayPriceWrapper,
  ReservationDetailText,
  ReservationPriceContainer,
  ReservationDetailButton,
} from "./RestaurantSeat";
import SeatingMap from "../SeatingMap/SeatingMap.tsx";
import SeatDecorateModal from "../SeatDecorateModal/SeatDecorateModal.tsx";
import Clock from "../../../../assets/restaurant/Clock.svg";
import People from "../../../../assets/restaurant/User.svg";
import Table from "../../../../assets/restaurant/table.svg";
import Person from "../../../../assets/restaurant/person.svg";
import Edit from "../../../../assets/restaurant/Edit Square.svg";

const RestaurantSeat = () => {
  const navigate = useNavigate();
  const [seatId, setSeatId] = useState(7);
  const [occupiedList, setOccupiedList] = useState([]);
  const [isSeatDecorateModalOpen, setIsSeatDecorateModalOpen] = useState(false);
  const [isMyRestaurant, setIsMyRestaurant] = useState(true);
  const selectedTableInfo = {
    startTime: "11:30",
    endTime: "12:30",
    memberCount: 4,
    tables: [3, 4, 7],
    reservationNickname: "리오넬",
    payPrice: 130000,
  };

  const reservationDetails = [
    {
      img: Clock,
      text: selectedTableInfo.startTime + "~" + selectedTableInfo.endTime,
    },
    {
      img: People,
      text: selectedTableInfo.memberCount + "명",
    },
    {
      img: Table,
      text: "테이블 " + selectedTableInfo.tables.join(","),
    },
    {
      img: Person,
      text: "예약자 " + selectedTableInfo.reservationNickname,
    },
  ];

  const handle404Error = () => {
    setIsMyRestaurant(false);
  };

  return (
    <RestaurantSeatContainer>
      <RestaurantSeatInfoContainer>
        <SeatingMap OccupiedList={occupiedList} on404Error={handle404Error} />
      </RestaurantSeatInfoContainer>
      <RestaurantSeatDetailContainer>
        <RestaurantDecoreateButton
          onClick={() => setIsSeatDecorateModalOpen(true)}
        >
          <p>매장 꾸미기</p>
          <RestaurantDecorateButton src={Edit} />
        </RestaurantDecoreateButton>
        <RestaurantSeatInfoWrapper>
          <RestaurantTableNumberInfo>
            <span>{seatId}</span>번 테이블
          </RestaurantTableNumberInfo>
          <RestaurantTableInfoHr />
          <TableInfoWrapper>
            <ReservationInfoTitle>예약 정보</ReservationInfoTitle>
            <ReservationDetailContainer>
              {reservationDetails.map((content, index) => (
                <ReservationDetail>
                  <ReservationDetailImage src={content.img} alt="img" />
                  <ReservationDetailText>{content.text}</ReservationDetailText>
                </ReservationDetail>
              ))}
            </ReservationDetailContainer>
            <ReservationPriceContainer>
              <PayPriceWrapper>
                결제 금액 ₩ {selectedTableInfo.payPrice.toLocaleString()}
              </PayPriceWrapper>
              <ReservationDetailButton>예약 상세보기</ReservationDetailButton>
            </ReservationPriceContainer>
          </TableInfoWrapper>
        </RestaurantSeatInfoWrapper>
      </RestaurantSeatDetailContainer>
      {isSeatDecorateModalOpen && (
        <SeatDecorateModal onClose={() => setIsSeatDecorateModalOpen(false)} />
      )}
    </RestaurantSeatContainer>
  );
};

export default RestaurantSeat;
