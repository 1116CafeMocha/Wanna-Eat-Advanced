import { useNavigate } from "react-router-dom";
import { UserModalContainer, UserModalButton } from "./UserModal";
import { signOut } from "@/api/user/user";
import { logout } from "@/stores/loginSlice";
import { useDispatch } from "react-redux";
import {
  open,
  close,
  setModalType,
  setTitle,
  setChildren,
  setHandleButtonClick,
  setIsOneButton,
  setAlertText,
  setCancelText,
  setConfirmText,
} from "@/stores/modalSlice.ts";
import MyPage from "@/pages/MyPage/MyPage.tsx";
import { notify } from "@/utils/notify";

interface CloseModalProps {
  closeModal: () => void;
}
const UserModal = ({ closeModal }: CloseModalProps) => {
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const handleSubmit = () => {
    dispatch(close());
  };
  const handleMyPageButtonClick = () => {
    dispatch(setModalType("setting"));
    dispatch(setTitle(`내 정보`));
    dispatch(setHandleButtonClick(handleSubmit));
    dispatch(setChildren(<MyPage />));
    dispatch(open());
    closeModal();
  };
  const handleLogoutButtonClick = async () => {
    const result = await signOut();
    if (result.status === 200) {
      console.log("성공");
      notify("로그아웃 되었습니다!");
    }
    dispatch(logout());
    localStorage.clear();
    closeModal();
  };

  const handleQRButtonClick = () => {
    navigate("/create-qr");
    closeModal();
  };

  return (
    <div>
      <UserModalContainer>
        <UserModalButton onClick={handleMyPageButtonClick}>
          내 정보
        </UserModalButton>
        <UserModalButton onClick={handleLogoutButtonClick}>
          로그아웃
        </UserModalButton>
        <UserModalButton onClick={handleQRButtonClick}>
          QR생성화면
        </UserModalButton>
      </UserModalContainer>
    </div>
  );
};

export default UserModal;
