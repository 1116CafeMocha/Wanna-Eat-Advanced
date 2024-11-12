import React, { useState } from "react";
import {
  MainContainer,
  MainTitle,
  MainTitleBanner,
  StepsContainer,
  StepButton,
  ContentContainer,
  StepBox,
  StepWrapper,
  StepText,
  StepContent,
  StepContext,
} from "@/pages/Main/components/Main2/Main2";
import Sub1 from "./components/Sub1/Sub1";
import Sub2 from "./components/Sub2/Sub2";
import Sub3 from "./components/Sub3/Sub3";
import Sub4 from "./components/Sub4/Sub4";
const Main2 = () => {
  const [activeStep, setActiveStep] = useState(1);

  const handleStepClick = (step: number) => {
    setActiveStep(step);
  };

  const renderContent = () => {
    switch (activeStep) {
      case 1:
        return <Sub1 />;
      case 2:
        return <Sub2 />;
      case 3:
        return <Sub3 />;
      case 4:
        return <Sub4 />;
      default:
        return null;
    }
  };

  return (
    <MainContainer>
      <MainTitleBanner>
        <MainTitle>힘들었던 시절은 가라!</MainTitle>
        <MainTitle>
          <span className="highlight">간단</span>하게{" "}
          <span className="highlight">매장 관리</span>하세요
        </MainTitle>
      </MainTitleBanner>
      <StepBox>
        <StepsContainer>
          <StepWrapper>
            <StepButton
              active={activeStep === 1}
              onClick={() => handleStepClick(1)}
            >
              1
            </StepButton>
            <StepContext>
              <StepText>Step01</StepText>
              <StepContent>사업자 등록</StepContent>
            </StepContext>
          </StepWrapper>
          <StepWrapper>
            <StepButton
              active={activeStep === 2}
              onClick={() => handleStepClick(2)}
            >
              2
            </StepButton>
            <StepContext>
              <StepText>Step02</StepText>
              <StepContent>매장 정보 및 메뉴 등록</StepContent>
            </StepContext>
          </StepWrapper>
          <StepWrapper>
            <StepButton
              active={activeStep === 3}
              onClick={() => handleStepClick(3)}
            >
              3
            </StepButton>
            <StepContext>
              <StepText>Step03</StepText>
              <StepContent>매장 구조도 등록</StepContent>
            </StepContext>
          </StepWrapper>
          <StepWrapper>
            <StepButton
              active={activeStep === 4}
              onClick={() => handleStepClick(4)}
            >
              4
            </StepButton>
            <StepContext>
              <StepText>Step04</StepText>
              <StepContent>매장 관리 준비 완료</StepContent>
            </StepContext>
          </StepWrapper>
        </StepsContainer>
        <ContentContainer>{renderContent()}</ContentContainer>
      </StepBox>
    </MainContainer>
  );
};

export default Main2;
