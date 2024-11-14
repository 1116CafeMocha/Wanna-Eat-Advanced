import { useState } from "react";
import GuestLoginBanner from "./components/GuestLoginBanner/GuestLoginBanner.tsx";
import UserLoginBanner from "./components/UserLoginBanner/UserLoginBanner.tsx";
import {
  HeaderStyled,
  LogoStyled,
  TabContainer,
  TabStyled,
  LoginStyled,
} from "./Header";
import HeaderTab from "./components/HeaderTab/HeaderTab.tsx";
import { useNavigate } from "react-router-dom";
import AlarmModal from "@/layouts/Header/components/AlarmModal/AlarmModal.tsx";
import UserModal from "@/layouts/Header/components/UserModal/UserModal.tsx";
import { useDispatch, useSelector } from "react-redux";
import { useAppSelector } from "@/stores/store.ts";
import { selectLogin } from "@/stores/loginSlice.ts";
const Header = () => {
  const tabTitles = {
    "매장 관리": "/restaurant",
    "예약 관리": "/reservation",
    "통계 관리": "/statistics",
  };

  const [isShowAlarm, setIsShowAlarm] = useState(false);
  const [isShowUser, setIsShowUser] = useState(false);

  const closeModal = () => {
    setIsShowAlarm(false);
  };

  const closeUserModal = () => {
    setIsShowUser(false);
  };

  const isLogin = useAppSelector(selectLogin);
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate("/");
  };

  const handleTabClick = (path: string) => {
    navigate(path);
  };

  return (
    <HeaderStyled>
      <LogoStyled onClick={handleLogoClick} style={{ cursor: "pointer" }}>
        <span className="highlight">W</span>anna
        <span className="highlight">E</span>at
      </LogoStyled>
      <TabStyled>
        <TabContainer>
          {Object.entries(tabTitles).map(([key, value]) => (
            <HeaderTab
              key={key}
              title={key}
              onClick={() => handleTabClick(value)}
            />
          ))}
        </TabContainer>
        <LoginStyled>
          {isLogin ? (
            <UserLoginBanner
              isShowAlarm={isShowAlarm}
              setIsShowAlarm={setIsShowAlarm}
              isShowUser={isShowUser}
              setIsShowUser={setIsShowUser}
            />
          ) : (
            <GuestLoginBanner />
          )}
        </LoginStyled>
      </TabStyled>
      {isShowAlarm && <AlarmModal closeModal={closeModal} />}
      {isShowUser && (
        <UserModal closeModal={closeUserModal}>
          <div>회원정보 수정</div>
          <div>로그아웃</div>
        </UserModal>
      )}
    </HeaderStyled>
  );
};

export default Header;
