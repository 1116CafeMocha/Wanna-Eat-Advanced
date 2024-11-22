import Button from "@/components/common/button/WEButton.tsx";
import SheetModalContainer from "./WESheetModal.ts";
import { HrStyled, ModalTitleStyled, ModalContentWrapper } from "../WEModal.ts";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/stores/store.ts";
import { close } from "@/stores/modalSlice.ts";

const WESheetModal = () => {
  const { title, confirmText, children, handleButtonClick } = useSelector(
    (state: RootState) => state.modal
  );
  const dispatch = useDispatch();

  return (
    <SheetModalContainer>
      <ModalContentWrapper>
        <ModalTitleStyled fontSize="15px">{title}</ModalTitleStyled>
        <HrStyled />
        <div>{children || <div>내용이 없습니다.</div>}</div>
      </ModalContentWrapper>
      <Button
        size="long"
        onClick={
          handleButtonClick ? handleButtonClick : () => dispatch(close())
        }
      >
        {confirmText}
      </Button>
    </SheetModalContainer>
  );
};

export default WESheetModal;
