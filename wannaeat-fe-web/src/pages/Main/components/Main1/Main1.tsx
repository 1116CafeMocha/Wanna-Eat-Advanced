import React from "react";
import { LogoStyled } from "../../../../layouts/Header/Header.ts";
import {
  MainContainer,
  MainTitleBanner,
  MainTitleStyled,
  MenuItemContainer,
  ArrowButton,
  ArrowContainer,
} from "./Main1.ts";
import MenuItem from "../MenuItem/MenuItem.tsx";
import Arrow from "@/assets/common/main/arrow.svg";
const Main = () => {
  const menuItems = [
    {
      icon: "reservation" as const,
      title: "예약 관리",
      path: "/reservation",
    },
    {
      icon: "menu" as const,
      title: "메뉴 관리",
      path: "/restaurant",
    },
    {
      icon: "time" as const,
      title: "영업시간 관리",
      path: "/restaurant",
    },
    {
      icon: "restaurant" as const,
      title: "매장 꾸미기",
      path: "/restaurant",
    },
    {
      icon: "statistics" as const,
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
        {menuItems.map((item, index) => (
          <MenuItem key={index} item={item} />
        ))}
      </MenuItemContainer>
      <ArrowContainer>
        <ArrowButton src={Arrow} />
      </ArrowContainer>
    </MainContainer>
  );
};

export default Main;
