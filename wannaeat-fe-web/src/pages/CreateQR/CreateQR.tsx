import React, { useState } from "react";
import Logo from "@/assets/common/Man.png";
import {
  CreateQRPageContainer,
  CreateQRPageLogo,
  CreateQRPageTitle,
  EnterButton,
  EnterTitle,
  BackIconImg,
} from "./CreateQR";
import { createQR } from "@/api/qr/qr";
import { useEffect } from "react";
import { getRestaurantInfo } from "@/api/restaurant/restaurant";
import BackIcon from "@/assets/common/back-white.svg";
import { useNavigate } from "react-router-dom";

// restaurantId의 타입 선언
const restaurantId: number = Number(localStorage.getItem("restaurantId")) || 29;

// 컴포넌트의 타입 선언
const CreateQRPage: React.FC = () => {
  const navigate = useNavigate();
  const [restaurantName, setRestaurantName] = React.useState("");
  const [img, setImg] = useState("");
  const handleBackButtonClick = async (): Promise<void> => {
    navigate("/");
  };

  // 버튼 클릭 핸들러의 타입 선언
  const handleEnterButtonClick = async (): Promise<void> => {
    try {
      const response = await createQR(restaurantId);
      const qrData = response.data;
      navigate("/qr-display", { state: { restaurantName, qrData } });
    } catch (error) {
      console.error("QR 생성 중 오류 발생:", error);
    }
  };

  useEffect(() => {
    const fetchRestaurantInfo = async (): Promise<void> => {
      try {
        const response = await getRestaurantInfo(restaurantId);
        const name = response.data.data.restaurantName;
        setRestaurantName(name);
      } catch (error) {
        console.error("식당 정보 조회 중 오류 발생:", error);
      }
    };
    fetchRestaurantInfo();
  }, []);

  return (
    <>
      <CreateQRPageContainer>
        <BackIconImg src={BackIcon} onClick={handleBackButtonClick} />
        <CreateQRPageLogo src={Logo} />
        <CreateQRPageTitle>{restaurantName || "싸은우 식당"}</CreateQRPageTitle>
        <EnterButton onClick={handleEnterButtonClick}>
          <EnterTitle>입장하기</EnterTitle>
          <img src={img} />
        </EnterButton>
      </CreateQRPageContainer>
    </>
  );
};

export default CreateQRPage;
