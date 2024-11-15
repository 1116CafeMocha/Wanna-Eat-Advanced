import React, { useState, useEffect, useRef } from "react";
import Calendar from "react-calendar";
import {
  AdminReservationContainer,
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
import { useDispatch, useSelector } from "react-redux";
import { fetchReservationByDay } from "@/stores/reservationSlice";
import { RootState, AppDispatch } from "@/stores/store";
import { selectRestaurantId } from "@/stores/userSlice";
import { getMonthReservations } from "@/api/reservation/reservation";
interface Reservation {
  reservationId: number;
  userName: string;
  reservationStartTime: string;
  reservationEndTime: string;
  memberCnt: number;
  tableList: number[];
}

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

const AdminReservation: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("전체");
  const [page, setPage] = useState<number>(0);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const restaurantId = localStorage.getItem("restaurantId");
  // Redux 상태에서 예약 데이터 가져오기
  const { reservations } = useSelector((state: RootState) => state.reservation);

  // 예약 리스트에 스크롤 이벤트 추가
  const reservationListRef = useRef<HTMLDivElement>(null);

  // 페이지에 들어왔을 때 오늘의 날짜를 기본값으로 설정
  useEffect(() => {
    // 현재 날짜 가져오기
    const currentDate = moment();
    // 년도와 월 숫자 파싱
    const currentYear = currentDate.year();
    const currentMonth = currentDate.month() + 1; // month()는 0부터 시작하므로 +1

    const getReservations = async () => {
      const result = await getMonthReservations(45, currentYear, currentMonth);
      console.log(result);
    };
    const today = new Date().toLocaleDateString("en-CA"); // "YYYY-MM-DD" 형식으로 출력
    setSelectedDate(today);
    dispatch(fetchReservationByDay({ date: today, page: 0 }));
    getReservations();
  }, []);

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
  const filteredReservations =
    reservations.filter((reservation: Reservation) => {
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
    const date = Array.isArray(value) ? value[0] : value;
    const formattedDate = date ? moment(date).format("YYYY-MM-DD") : null;

    if (formattedDate) {
      setSelectedDate(formattedDate);
      setPage(0);

      // 새로운 날짜 선택 시 기존 예약 데이터 초기화
      dispatch({ type: "reservation/resetReservations" });

      dispatch(fetchReservationByDay({ date: formattedDate, page: 0 }));
    }
  };

  const fetchMoreReservations = async () => {
    if (selectedDate) {
      const nextPage = page + 1;
      const result = await dispatch(
        fetchReservationByDay({ date: selectedDate, page: nextPage })
      );

      if (
        (result.payload as { reservations: Reservation[] }).reservations
          .length > 0
      ) {
        if (reservationListRef.current) {
          reservationListRef.current.scrollTop -= 2; // 스크롤 위치를 약간 위로
        }
      }

      // 페이지 상태 업데이트
      setPage(nextPage);
    }
  };

  const handleScroll = () => {
    if (reservationListRef.current) {
      const { scrollTop, clientHeight, scrollHeight } =
        reservationListRef.current;

      if (scrollTop + clientHeight >= scrollHeight - 1) {
        fetchMoreReservations();
      }
    }
  };

  // ReservationList에 스크롤 이벤트 추가
  useEffect(() => {
    if (reservationListRef.current) {
      reservationListRef.current.addEventListener("scroll", handleScroll);
    }
    return () => {
      if (reservationListRef.current) {
        reservationListRef.current.removeEventListener("scroll", handleScroll);
      }
    };
  }, [page, selectedDate, filter]);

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
              onClick={() => setFilter(status)}
            >
              {status}
            </FilterButton>
          ))}
        </FilterButtons>
        <ReservationList ref={reservationListRef}>
          {filteredReservations.length > 0 ? (
            filteredReservations.map((reservation: Reservation) => (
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
