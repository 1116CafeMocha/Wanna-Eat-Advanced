import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getReservationInfoByDay } from "@/api/reservation/reservation";

interface Reservation {
  reservationId: number;
  userName: string;
  reservationStartTime: string;
  reservationEndTime: string;
  memberCnt: number;
  tableList: number[];
}

interface ReservationState {
  reservationDate: string;
  reservations: Reservation[];
  page: number;
}

const initialState: ReservationState = {
  reservationDate: "",
  reservations: [],
  page: 0,
};

// 비동기 액션
export const fetchReservationByDay = createAsyncThunk(
  "reservation/fetchByDay",
  async ({ date, page }: { date: string; page: number }) => {
    const response = await getReservationInfoByDay(date, page, 5);
    return {
      page,
      reservationDate: response.data.reservationDate,
      reservations: response.data.reservations,
    };
  }
);

const reservationSlice = createSlice({
  name: "reservation",
  initialState,
  reducers: {
    resetReservations: (state) => {
      state.reservations = []; // 예약 리스트 초기화
      state.page = 0; // 페이지 초기화
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchReservationByDay.fulfilled, (state, action) => {
      console.log("Fetched data:", action.payload); // 확인용 로그 추가

      if (action.payload.page === 0) {
        state.reservations = action.payload.reservations; // 첫 페이지에서는 초기화
      } else {
        state.reservations = [
          ...state.reservations,
          ...action.payload.reservations,
        ]; // 이후 페이지에서는 누적
      }
      state.page = action.payload.page + 1; // 다음 페이지로 업데이트
    });
  },
});

export const { resetReservations } = reservationSlice.actions;
export default reservationSlice.reducer;
