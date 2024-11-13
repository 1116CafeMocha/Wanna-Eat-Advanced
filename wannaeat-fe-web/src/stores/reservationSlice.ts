import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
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
  async ({
    date,
    page,
    size,
  }: {
    date: string;
    page: number;
    size: number;
  }) => {
    const response = await getReservationInfoByDay(date, page, size);
    return response.data;
  }
);

const reservationSlice = createSlice({
  name: "reservation",
  initialState,
  reducers: {
    addReservations: (state, action: PayloadAction<Reservation[]>) => {
      state.reservations = [...state.reservations, ...action.payload];
    },
    resetReservations: (state) => {
      state.reservations = [];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchReservationByDay.fulfilled, (state, action) => {
      if (action.payload) {
        state.reservations = action.payload.reservations;
        state.reservationDate = action.payload.reservationDate;
      }
    });
  },
});

export const { addReservations, resetReservations } = reservationSlice.actions;

export default reservationSlice.reducer;
