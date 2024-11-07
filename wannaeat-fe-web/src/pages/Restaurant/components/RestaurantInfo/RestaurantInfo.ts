import theme from "@/styles/theme";
import styled from "styled-components";

export const RestaurantInfoContainer = styled.div`
  height: 50vh;
  border-radius: 10px;
  border: 1px solid ${theme.color.gray};
  padding: 1rem;
  margin: 2rem;
`;

export const RestaurantInfoTitle = styled.p`
  font-size: ${theme.fontSize.px30};
  font-weight: bold;
  text-align: center;
  padding: 1rem 0;
`;

export const RestaurantInputWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
`;

export const RestaurantInputTitle = styled.p`
  font-size: ${theme.fontSize.px21};
  font-weight: bold;
`;

export const RestaurantInputContainer = styled.div`
  text-align: center;

  > * {
    margin: 1rem 0;
  }
`;
