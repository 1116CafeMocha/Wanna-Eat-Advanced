import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import {
  AdminReservationContainer,
  CalendarSection,
  ReservationSection,
  FilterButtons,
  FilterButton,
  ReservationList,
  ReservationItem,
  NoReservation,
  ReservationUser,
  ReservationTime,
  ReservationDetails,
  ReservationTable,
  ReservationHeadcount,
  WeekText,
  DayText,
  IconWrapper,
  TextContainer,
  CalendarStyled,
  CalendarWrapper,
} from "@/pages/AdminReservation/AdminReservation";
import moment from "moment";
import { useNavigate } from "react-router-dom";

interface Reservation {
  reservationId: number;
  userName: string;
  reservationStartTime: string;
  reservationEndTime: string;
  memberCnt: number;
  tableList: number[];
}

interface Data {
  reservationDate: string;
  reservations: Reservation[];
}

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

const AdminReservation: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("전체");
  const navigate = useNavigate();

  // 페이지에 들어왔을 때 오늘의 날짜를 기본값으로 설정
  useEffect(() => {
    const today = new Date().toLocaleDateString("en-CA"); // "YYYY-MM-DD" 형식으로 출력
    setSelectedDate(today);
  }, []);

  // 더미 데이터
  const data: Data[] = [
    {
      reservationDate: "2024-11-07",
      reservations: [
        {
          reservationId: 20,
          userName: "비회원",
          reservationStartTime: "14:05:00",
          reservationEndTime: "19:38:00",
          memberCnt: 2,
          tableList: [1, 2, 3],
        },
        {
          reservationId: 21,
          userName: "테무천우희",
          reservationStartTime: "14:09:00",
          reservationEndTime: "14:10:00",
          memberCnt: 1,
          tableList: [5],
        },
        {
          reservationId: 22,
          userName: "비회원",
          reservationStartTime: "09:00:00",
          reservationEndTime: "11:04:00",
          memberCnt: 3,
          tableList: [5],
        },
        {
          reservationId: 23,
          userName: "비회원",
          reservationStartTime: "23:00:00",
          reservationEndTime: "23:31:00",
          memberCnt: 3,
          tableList: [5],
        },
      ],
    },
  ];

  // 현재 날짜와 시간
  const currentDateTime = new Date();

  // 선택된 날짜에서 일자(Day)만 추출
  const day: string | undefined = selectedDate
    ? selectedDate.split("-")[2]
    : undefined;

  // 선택된 날짜에서 요일을 추출
  const dayOfWeek: string | undefined = selectedDate
    ? new Date(selectedDate).toLocaleDateString("en-US", { weekday: "long" })
    : undefined;

  // 선택된 날짜에 해당하는 예약 필터링 및 상태 필터링
  const selectedReservations =
    data
      .find((d) => d.reservationDate === selectedDate)
      ?.reservations.filter((reservation) => {
        const startDateTime = new Date(
          `${selectedDate}T${reservation.reservationStartTime}`
        );
        const endDateTime = new Date(
          `${selectedDate}T${reservation.reservationEndTime}`
        );

        if (filter === "방문예정") {
          return startDateTime > currentDateTime;
        } else if (filter === "방문중") {
          return (
            startDateTime <= currentDateTime && endDateTime > currentDateTime
          );
        } else if (filter === "방문완료") {
          return endDateTime <= currentDateTime;
        }
        return true; // "전체" 필터일 경우
      }) || [];

  const handleDateChange = (value: Value) => {
    console.log(value);
    if (value) {
      // value가 배열일 수 있으므로 검사
      const date = Array.isArray(value) ? value[0] : value;

      const formattedDate = date ? moment(date).format("YYYY-MM-DD") : null;
      console.log("formattedDate", formattedDate);
      setSelectedDate(formattedDate);
    }
  };

  const handleFilterChange = (status: string) => {
    setFilter(status);
  };

  const handleReservationClick = (reservationId: number) => {
    navigate(`/reservation/detail/${reservationId}`);
  };

  return (
    <AdminReservationContainer>
      <CalendarWrapper>
        <CalendarStyled
          onChange={handleDateChange}
          value={selectedDate ? new Date(selectedDate) : null}
        />
      </CalendarWrapper>
      <ReservationSection>
        <WeekText>{dayOfWeek}</WeekText>
        <DayText>{day}</DayText>
        <FilterButtons>
          {["전체", "방문예정", "방문중", "방문완료"].map((status) => (
            <FilterButton
              key={status}
              isActive={filter === status}
              onClick={() => handleFilterChange(status)}
            >
              {status}
            </FilterButton>
          ))}
        </FilterButtons>
        <ReservationList>
          {selectedReservations.length > 0 ? (
            selectedReservations.map((reservation) => (
              <ReservationItem
                key={reservation.reservationId}
                onClick={() =>
                  handleReservationClick(reservation.reservationId)
                }
              >
                <IconWrapper>
                  {/* 이미지가 있다면 <img src="이미지경로" alt="아이콘" /> 추가 */}
                </IconWrapper>
                <TextContainer>
                  <ReservationTime>
                    {filter !== "전체" && `[${filter}]`}{" "}
                    {reservation.reservationStartTime.substring(0, 5)} ~
                    {reservation.reservationEndTime.substring(0, 5)}
                  </ReservationTime>
                  <ReservationUser>
                    예약자: {reservation.userName}
                  </ReservationUser>
                  <ReservationDetails>
                    <ReservationTable>
                      {reservation.tableList.join(", ")}번 테이블
                    </ReservationTable>
                    <ReservationHeadcount>
                      인원: {reservation.memberCnt}명
                    </ReservationHeadcount>
                  </ReservationDetails>
                </TextContainer>
              </ReservationItem>
            ))
          ) : (
            <NoReservation>해당 날짜에 예약이 없습니다.</NoReservation>
          )}
        </ReservationList>
      </ReservationSection>
    </AdminReservationContainer>
  );
};

export default AdminReservation;
