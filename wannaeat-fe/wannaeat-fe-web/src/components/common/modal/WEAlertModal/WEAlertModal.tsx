import {
  ModalStyled,
  TitleStyled,
  ButtonContainerStyled,
  OneButtonContainerStyled,
} from "./WEAlertModal";
import WEButton from "@/components/common/button/WEButton.tsx";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/stores/store.ts";
import { close } from "@/stores/modalSlice";

const WEAlertModal = () => {
  const { alertText, cancelText, confirmText, isOneButton, handleButtonClick } =
    useSelector((state: RootState) => state.modal);
  const dispatch = useDispatch();

  return (
    <ModalStyled>
      <TitleStyled>{alertText}</TitleStyled>
      {isOneButton ? (
        <OneButtonContainerStyled>
          <WEButton
            size="long"
            onClick={() => {
              if (handleButtonClick) {
                handleButtonClick();
              }
              dispatch(close());
            }}
          >
            {confirmText}
          </WEButton>
        </OneButtonContainerStyled>
      ) : (
        <ButtonContainerStyled>
          <WEButton
            size="modal"
            onClick={() => dispatch(close())}
            backgroundColor="gray"
            color="black"
          >
            {cancelText}
          </WEButton>
          <WEButton
            size="modal"
            onClick={() => {
              if (handleButtonClick) {
                handleButtonClick();
              }
              dispatch(close());
            }}
          >
            {confirmText}
          </WEButton>
        </ButtonContainerStyled>
      )}
    </ModalStyled>
  );
};

export default WEAlertModal;
