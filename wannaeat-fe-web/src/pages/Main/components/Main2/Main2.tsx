import React, { useState } from "react";
import {
  MainContainer,
  MainTitle,
  MainTitleBanner,
  StepsContainer,
  StepButton,
  ContentContainer,
  StyledImg,
  StepBox,
  StepWrapper,
  StepText,
  StepContent,
  StepContext,
} from "@/pages/Main/components/Main2/Main2";

import image1 from "@/assets/common/main/laptop_manageRegist.svg";
import image2 from "@/assets/common/main/laptop_restaurantRegist.svg";
import image3 from "@/assets/common/main/restaurant-admin.svg";
import image4 from "@/assets/common/Man.png";

const Main2 = () => {
  const [activeStep, setActiveStep] = useState(1);

  const handleStepClick = (step: number) => {
    setActiveStep(step);
  };

  const images = [image1, image2, image3, image4];
  const renderContent = () => {
    return (
      <StyledImg src={images[activeStep - 1]} alt={`Step ${activeStep}`} />
    );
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
          {[1, 2, 3, 4].map((step) => (
            <StepWrapper key={step}>
              <StepButton
                active={activeStep === step}
                onClick={() => handleStepClick(step)}
              >
                {step}
              </StepButton>
              <StepContext>
                <StepText active={activeStep === step}>Step0{step}</StepText>
                <StepContent active={activeStep === step}>
                  {step === 1 && "사업자 등록"}
                  {step === 2 && "매장 정보 및 메뉴 등록"}
                  {step === 3 && "매장 구조도 등록"}
                  {step === 4 && "매장 관리 준비 완료"}
                </StepContent>
              </StepContext>
            </StepWrapper>
          ))}
        </StepsContainer>
        <ContentContainer>{renderContent()}</ContentContainer>
      </StepBox>
    </MainContainer>
  );
};

export default Main2;
