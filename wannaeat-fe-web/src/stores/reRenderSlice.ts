import { createSlice } from "@reduxjs/toolkit";

type RenderState = {
  reRender: boolean;
};

const initialState: RenderState = {
  reRender: false,
};

const renderSlice = createSlice({
  name: "rerender",
  initialState,
  reducers: {
    reRenderPlz(state) {
      state.reRender = !state.reRender;
      console.log("reRender: ", state.reRender);
    },
  },
});

export const { reRenderPlz } = renderSlice.actions;

export default renderSlice.reducer;
