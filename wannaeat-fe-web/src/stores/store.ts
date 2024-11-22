import { configureStore } from "@reduxjs/toolkit";
import loginSlice from "./loginSlice";
import userSlice from "./userSlice";
import modalSlice from "./modalSlice";
import myRestaurantSlice from "./myRestaurantSlice";
import reservationSlice from "./reservationSlice";
import gridReducer from "./gridSlice";
import reRenderSlice from "./reRenderSlice";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";

const store = configureStore({
  reducer: {
    login: loginSlice,
    user: userSlice,
    restaurant: myRestaurantSlice,
    modal: modalSlice,
    reservation: reservationSlice,
    grid: gridReducer,
    reRenderPlz: reRenderSlice,
  },
});

export default store;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
