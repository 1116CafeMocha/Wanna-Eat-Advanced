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
const Header = () => {
  const tabTitles: string[] = ["매장 관리", "예약 관리", "통계 관리"];
  const [isLogin, _setIsLogin] = useState(false);
  const [nickname, _setNickname] = useState("쑤마니");
  return (
    <HeaderStyled>
      <LogoStyled>
        <span className="highlight">W</span>anna
        <span className="highlight">E</span>at
      </LogoStyled>
      <TabStyled>
        <TabContainer>
          {tabTitles.map((title) => {
            return <HeaderTab title={title} />;
          })}
        </TabContainer>
        <LoginStyled>
          {isLogin ? (
            <UserLoginBanner nickname={nickname} />
          ) : (
            <GuestLoginBanner />
          )}
        </LoginStyled>
      </TabStyled>
    </HeaderStyled>
  );
};

export default Header;
