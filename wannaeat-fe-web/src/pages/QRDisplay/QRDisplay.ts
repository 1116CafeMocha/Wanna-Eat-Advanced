import styled from "styled-components";

export const QRDisplayContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #f5f5f5;
`;

export const RestaurantName = styled.h1`
  font-size: 3rem;
  margin-bottom: 2.5rem;
`;

export const QRCodeImage = styled.img`
  width: 300px;
  height: 300px;
`;
