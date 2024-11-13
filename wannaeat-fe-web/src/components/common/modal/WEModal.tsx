import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/stores/store.ts";
import WEAlertModal from "./WEAlertModal/WEAlertModal.tsx";
import WESheetModal from "./WESheetModal/WESheetModal.tsx";
import WESettingModal from "./WESettingModal/WESettingModal.tsx";
import styled from "styled-components";
import theme from "@/styles/theme.ts";
import { open, close } from "@/stores/modalSlice.ts";

const WEModal = () => {
  const { modalType, isModalVisible } = useSelector(
    (state: RootState) => state.modal
  );

  const ModalStyled = styled.div<{ isModalVisible: boolean }>`
    position: relative;
    z-index: ${theme.zIndex.modal};
    display: ${({ isModalVisible }) => (isModalVisible ? "grid" : "none")};
  `;

  return (
    <ModalStyled isModalVisible={isModalVisible}>
      {modalType === "alert" && <WEAlertModal isOneButton={false} />}
      {modalType === "sheet" && <WESheetModal />}
      {modalType === "setting" && <WESettingModal />}
    </ModalStyled>
  );
};

export default WEModal;
