import React, { useState, useEffect, useRef, useCallback } from "react";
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
import {
  fetchReservationByDay,
  addReservations,
  resetReservations,
} from "@/stores/reservationSlice";
import { RootState, AppDispatch } from "@/stores/store";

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
  const [hasMore, setHasMore] = useState<boolean>(true);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  // Redux 상태에서 예약 데이터 가져오기
  const { reservations } = useSelector((state: RootState) => state.reservation);

  // 페이지에 들어왔을 때 오늘의 날짜를 기본값으로 설정
  useEffect(() => {
    const today = new Date().toLocaleDateString("en-CA"); // "YYYY-MM-DD" 형식으로 출력
    setSelectedDate(today);
    dispatch(resetReservations());
    loadReservations(today, 0); // 초기 데이터 로드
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

  const loadReservations = async (date: string, page: number) => {
    const result = await dispatch(
      fetchReservationByDay({ date, page, size: 5 })
    );
    const newReservations = result.payload.reservations;

    if (newReservations.length < 5) {
      setHasMore(false); // 더 이상 로드할 데이터가 없을 경우
    } else {
      setHasMore(true);
    }

    dispatch(addReservations(newReservations)); // 새로운 데이터만 추가
    setPage(page + 1); // 페이지 증가
  };

  const loadMoreReservations = async () => {
    if (hasMore && selectedDate) {
      await loadReservations(selectedDate, page);
    }
  };

  const handleDateChange = (value: Value) => {
    const date = Array.isArray(value) ? value[0] : value;
    const formattedDate = date ? moment(date).format("YYYY-MM-DD") : null;

    if (formattedDate && formattedDate !== selectedDate) {
      setSelectedDate(formattedDate);
      dispatch(resetReservations()); // 날짜 변경 시 기존 데이터 초기화
      loadReservations(formattedDate, 0);
    }
  };

  const lastReservationElementRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (observerRef.current) observerRef.current.disconnect();
      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          loadMoreReservations();
        }
      });
      if (node) observerRef.current.observe(node);
    },
    [hasMore, page, selectedDate]
  );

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
          {filteredReservations.length > 0 ? (
            filteredReservations.map((reservation: Reservation, index) => (
              <ReservationItem
                key={reservation.reservationId}
                ref={
                  index === filteredReservations.length - 1
                    ? lastReservationElementRef
                    : null
                }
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
