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
  async (date: string) => {
    const response = await getReservationInfoByDay(date, 0, 10);
    return response.data;
  }
);

const reservationSlice = createSlice({
  name: "reservation",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchReservationByDay.fulfilled, (state, action) => {
      state.reservationDate = action.payload.reservationDate;
      state.reservations = action.payload.reservations;
    });
  },
});

export default reservationSlice.reducer;
