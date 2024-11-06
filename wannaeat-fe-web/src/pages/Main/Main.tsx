import { LogoStyled } from "../../layouts/Header/Header.ts";
import {
  MainContainer,
  MainTitleBanner,
  MainTitleStyled,
  MenuItemContainer,
  ArrowButton,
  ArrowContainer,
} from "./Main.ts";
import MenuItem from "../Main/components/MenuItem/MenuItem.tsx";
import Arrow from "../../assets/common/main/arrow.svg";
const Main = () => {
  const menuItems = [
    {
      icon: "reservation",
      title: "예약 관리",
      path: "/reservation",
    },
    {
      icon: "menu",
      title: "메뉴 관리",
      path: "/menu",
    },
    {
      icon: "time",
      title: "영업시간 관리",
      path: "/time",
    },
    {
      icon: "restaurant",
      title: "매장 꾸미기",
      path: "/restaurant",
    },
    {
      icon: "statistics",
      title: "매장 통계",
      path: "/statistics",
    },
  ];
  return (
    <MainContainer>
      <MainTitleBanner>
        <MainTitleStyled>매장 관리의 모든 것을</MainTitleStyled>
        <LogoStyled fontSize={"5rem"}>
          <span className="highlight">W</span>anna
          <span className="highlight">E</span>at
          <MainTitleStyled>에서</MainTitleStyled>
        </LogoStyled>
      </MainTitleBanner>
      <MenuItemContainer>
        {menuItems.map((item) => (
          <MenuItem item={item} />
        ))}
      </MenuItemContainer>
      <ArrowContainer>
        <ArrowButton src={Arrow} />
      </ArrowContainer>
    </MainContainer>
  );
};

export default Main;
