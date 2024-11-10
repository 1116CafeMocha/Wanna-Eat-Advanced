import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "./store";

interface StateType {
  nickname: string;
  restaurantId: number;
  restaurantName: string;
}

const initialState: StateType = {
  nickname: "쑤마니",
  restaurantId: 0,
  restaurantName: "탕화쿵푸 마라탕",
};

const userSlice = createSlice({
  name: "userSlice",
  initialState: initialState,
  reducers: {
    updateNickname: (state, action) => {
      state.nickname = action.payload;
    },
    updateRestaurantId: (state, action) => {
      state.restaurantId = action.payload;
    },
    updateRestaurantName: (state, action) => {
      state.restaurantName = action.payload;
    },
  },
});

export const { updateNickname, updateRestaurantId, updateRestaurantName } =
  userSlice.actions;
export const selectNickname = (state: RootState) => state.user.nickname;
export const selectRestaurantId = (state: RootState) => state.user.restaurantId;
export const selectRestaurantName = (state: RootState) =>
  state.user.restaurantName;
export default userSlice.reducer;
