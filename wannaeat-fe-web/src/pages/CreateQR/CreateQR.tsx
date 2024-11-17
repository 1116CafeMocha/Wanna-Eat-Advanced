import React from "react";
import Logo from "@/assets/common/Man.png";
import {
  CreateQRPageContainer,
  CreateQRPageLogo,
  CreateQRPageTitle,
  EnterButton,
  EnterTitle,
} from "./CreateQR";
import { createQR } from "@/api/qr/qr";

// restaurantId의 타입 선언
const restaurantId: number = 29;

// 버튼 클릭 핸들러의 타입 선언
const handleEnterButtonClick = async (): Promise<void> => {
  try {
    const response = await createQR(restaurantId);
    console.log(response);
  } catch (error) {
    console.error("QR 생성 중 오류 발생:", error);
  }
};

// 컴포넌트의 타입 선언
const CreateQRPage: React.FC = () => {
  return (
    <CreateQRPageContainer>
      <CreateQRPageLogo src={Logo} />
      <CreateQRPageTitle>싸은우 식당</CreateQRPageTitle>
      <EnterButton onClick={handleEnterButtonClick}>
        <EnterTitle>입장하기</EnterTitle>
      </EnterButton>
    </CreateQRPageContainer>
  );
};

export default CreateQRPage;
