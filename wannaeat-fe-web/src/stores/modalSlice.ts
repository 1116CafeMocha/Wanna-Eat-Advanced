import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ReactNode } from "react";

interface ModalState {
  isModalVisible: boolean;
  isOneButton: boolean;
  modalType: string;
  title: string;
  alertText: string;
  cancelText: string;
  confirmText: string;
  children: ReactNode;
  handleButtonClick: (() => void) | null;
}

const initialState: ModalState = {
  isModalVisible: false,
  isOneButton: true,
  modalType: "",
  title: "",
  alertText: "취소하시겠습니까?",
  cancelText: "취소",
  confirmText: "확인",
  children: <div></div>,
  handleButtonClick: null,
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openModal(state) {
      state.isModalVisible = true;
    },
    closeModal(state) {
      state.isModalVisible = false;
    },
    setTitle(state, action: PayloadAction<string>) {
      state.title = action.payload;
    },
    setModalType(state, action: PayloadAction<string>) {
      state.modalType = action.payload;
    },
    setAlertText(state, action: PayloadAction<string>) {
      state.alertText = action.payload;
    },
    setCancelText(state, action: PayloadAction<string>) {
      state.cancelText = action.payload;
    },
    setConfirmText(state, action: PayloadAction<string>) {
      state.confirmText = action.payload;
    },
    setChildren(state, action: PayloadAction<ReactNode>) {
      state.children = action.payload;
    },
    setIsOneButton(state, action: PayloadAction<boolean>) {
      state.isOneButton = action.payload;
    },
    setHandleButtonClick(state, action: PayloadAction<(() => void) | null>) {
      state.handleButtonClick = action.payload;
    },
  },
});

export const {
  openModal,
  closeModal,
  setTitle,
  setModalType,
  setAlertText,
  setCancelText,
  setConfirmText,
  setChildren,
  setIsOneButton,
  setHandleButtonClick,
} = modalSlice.actions;
export default modalSlice.reducer;
