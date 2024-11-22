import theme from "@/styles/theme";
import styled from "styled-components";

export const RestaurantContainer = styled.div`
  position: fixed;
  margin-top: 10vh;
  width: 100vw;
`;

export const RestaurantInfoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  background: #fed5d5;
  height: 16vh;
  padding: 1% 15%;
`;

export const RestaurantName = styled.p`
  font-size: ${theme.fontSize.px35};
  font-family: "Freesentation-5Medium";
  margin: 1rem 0;
`;

export const RestaurantManageButtonContainer = styled.div``;

export const RestaurantManageButton = styled.button<{ isSelected?: boolean }>`
  border-radius: 15px;
  border: 1px solid white;
  font-size: ${theme.fontSize.px17};
  color: ${(props) => (props.isSelected ? "white" : "black")};
  background: ${(props) => (props.isSelected ? theme.color.primary : "white")};
  padding: 0.3rem;
  margin-right: 0.5rem;
  width: 7.5rem;
  height: 2.3rem;
`;

export const RestaurantInfoContainer = styled.div`
  margin: 0 9vw;
  height: 69vh;
`;
