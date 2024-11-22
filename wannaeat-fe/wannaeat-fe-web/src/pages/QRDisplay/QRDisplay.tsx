import React from "react";
import { useLocation } from "react-router-dom";
import { QRDisplayContainer, RestaurantName, QRCodeImage } from "./QRDisplay";

const QRDisplayPage: React.FC = () => {
  const location = useLocation();
  const { restaurantName, qrData } = location.state || {}; // 전달된 데이터

  if (!restaurantName || !qrData) {
    return <div>데이터가 없습니다.</div>; // 데이터가 없을 경우 처리
  }

  return (
    <QRDisplayContainer>
      <RestaurantName>{restaurantName}</RestaurantName>
      <QRCodeImage src={`data:image/PNG;base64,${qrData}`} />
    </QRDisplayContainer>
  );
};

export default QRDisplayPage;
