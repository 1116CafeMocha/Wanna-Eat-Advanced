import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/stores/store.ts";
import { HrStyled, ModalTitleStyled, ModalContentWrapper } from "../WEModal.ts";
import Button from "@/components/common/button/WEButton.tsx";
import { SettingModalContainer, ButtonWrapper } from "./WESettingModal.ts";
import { close } from "../../../../stores/modalSlice";

const WESettingModal = () => {
  const { title, children, handleButtonClick } = useSelector(
    (state: RootState) => state.modal
  );
  const dispatch = useDispatch();

  return (
    <SettingModalContainer>
      <ModalContentWrapper>
        <ModalTitleStyled fontSize="13px">{title}</ModalTitleStyled>
        <HrStyled />
        <div>{children || <div>내용이 없습니다.</div>}</div>
      </ModalContentWrapper>
      <ButtonWrapper>
        <Button
          size="long"
          onClick={() => handleButtonClick && handleButtonClick()}
        >
          확인
        </Button>
        <Button size="long" onClick={() => dispatch(close())}>
          닫기
        </Button>
      </ButtonWrapper>
    </SettingModalContainer>
  );
};

export default WESettingModal;
