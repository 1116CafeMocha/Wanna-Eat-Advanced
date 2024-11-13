import { useDispatch } from "react-redux";
import {
  close,
  setHandleButtonClick,
  setIsOneButton,
  setModalType,
  setAlertText,
  open,
  setConfirmText,
} from "@/stores/modalSlice.ts";
import { ReactNode } from "react";

const useAlert = () => {
  const dispatch = useDispatch();

  const showAlert = (text: string | ReactNode) => {
    dispatch(setModalType("alert"));
    dispatch(setConfirmText("확인"));
    dispatch(setAlertText(text));
    dispatch(setHandleButtonClick(() => dispatch(close())));
    dispatch(setIsOneButton(true));
    dispatch(open());
  };

  return showAlert;
};

export default useAlert;
