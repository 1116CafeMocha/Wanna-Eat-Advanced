import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "./store";

interface StateType {
  isLogin: boolean;
}

const initialState: StateType = {
  isLogin: false,
};

const loginSilce = createSlice({
  name: "loginSilce",
  initialState: initialState,
  reducers: {
    login: (state: StateType) => {
      state.isLogin = true;
    },
    logout: (state: StateType) => {
      state.isLogin = false;
    },
  },
});

export const { login, logout } = loginSilce.actions;
export const selectLogin = (state: RootState) => state.login.isLogin;
export default loginSilce.reducer;
