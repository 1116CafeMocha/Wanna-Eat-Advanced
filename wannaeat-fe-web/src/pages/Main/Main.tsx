import { LogoStyled } from "../../layouts/Header/Header.ts";
import { MainContainer, MainTitleBanner, MainTitleStyled } from "./Main.ts";

const Main = () => {
  return (
    <MainContainer>
      <MainTitleBanner>
        <MainTitleStyled>매장 관리의 모든 것을</MainTitleStyled>
        <LogoStyled fontSize={"5.625rem"}>
          <span className="highlight">W</span>anna
          <span className="highlight">E</span>at
          <span>에서</span>
        </LogoStyled>
      </MainTitleBanner>
      <div></div>
    </MainContainer>
  );
};

export default Main;
