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
  return (
    <HeaderStyled>
      <LogoStyled>
        <div>
          <span className="highlight">W</span>anna
          <span className="highlight">E</span>at
        </div>
      </LogoStyled>
      <TabStyled>
        <TabContainer>
          {tabTitles.map((title) => {
            return <HeaderTab title={title} />;
          })}
        </TabContainer>
        <LoginStyled>로그인</LoginStyled>
      </TabStyled>
    </HeaderStyled>
  );
};

export default Header;
