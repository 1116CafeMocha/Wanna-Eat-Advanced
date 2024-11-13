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
}

const initialState: ReservationState = {
  reservationDate: "",
  reservations: [],
};

// 비동기 액션
export const fetchReservationByDay = createAsyncThunk(
  "reservation/fetchByDay",
  async ({ date, page }: { date: string; page: number }) => {
    const response = await getReservationInfoByDay(date, page, 5);
    return response.data;
  }
);

const reservationSlice = createSlice({
  name: "reservation",
  initialState,
  reducers: {
    resetReservations: (state) => {
      state.reservations = []; // 예약 리스트 초기화
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchReservationByDay.fulfilled, (state, action) => {
      if (state.page === 0) {
        state.reservations = action.payload.reservations; // 첫 페이지에서는 초기화
      } else {
        state.reservations = [
          ...state.reservations,
          ...action.payload.reservations,
        ]; // 이후 페이지에서는 누적
      }
    });
  },
});

export const { resetReservations } = reservationSlice.actions;
export default reservationSlice.reducer;
