import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "./store";
import type { PayloadAction } from "@reduxjs/toolkit";

interface StateType {
  email: string;
  nickname: string;
  restaurantId: number;
  restaurantName: string;
}

const initialState: StateType = {
  email: "",
  nickname: "쑤마니",
  restaurantId: 0,
  restaurantName: "탕화쿵푸 마라탕",
};

const userSlice = createSlice({
  name: "userSlice",
  initialState: initialState,
  reducers: {
    updateEmail: (state, action: PayloadAction<string>) => {
      state.email = action.payload;
    },
    updateNickname: (state, action: PayloadAction<string>) => {
      state.nickname = action.payload;
    },
    updateRestaurantId: (state, action: PayloadAction<number>) => {
      state.restaurantId = action.payload;
    },
    updateRestaurantName: (state, action: PayloadAction<string>) => {
      state.restaurantName = action.payload;
    },
  },
});

export const {
  updateEmail,
  updateNickname,
  updateRestaurantId,
  updateRestaurantName,
} = userSlice.actions;
export const selectEmail = (state: RootState) => state.user.email;
export const selectNickname = (state: RootState) => state.user.nickname;
export const selectRestaurantId = (state: RootState) => state.user.restaurantId;
export const selectRestaurantName = (state: RootState) =>
  state.user.restaurantName;
export default userSlice.reducer;
