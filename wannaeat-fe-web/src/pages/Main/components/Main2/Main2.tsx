import React from "react";
import {
  MainContainer,
  MainTitle,
  MainTitleBanner,
} from "@/pages/Main/components/Main2/Main2";
const Main2 = () => {
  return (
    <MainContainer>
      <MainTitleBanner>
        <MainTitle>힘들었던 시절은 가라!</MainTitle>
        <MainTitle>
          <span className="highlight">간단</span>하게{" "}
          <span className="highlight">매장 관리</span>하세요
        </MainTitle>
      </MainTitleBanner>
    </MainContainer>
  );
};

export default Main2;
