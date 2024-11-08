import theme from "@/styles/theme";
import styled from "styled-components";

export const RestaurantSeatContainer = styled.div`
  display: flex;
  flex-direction: row;
  padding: 1rem;
  height: 90%;
  justify-content: center;
  align-item: center;
  > * {
    margin: 1rem;
  }
`;

export const RestaurantSeatInfoImg = styled.img`
  widht: 100%;
  height: 100%;
  display: flex;
`;
export const RestaurantSeatInfoContainer = styled.div`
  border: 1px solid ${theme.color.gray};
  border-radius: 10px;
  width: 45%;
`;
export const RestaurantSeatDetailContainer = styled.div`
  width: 45%;
`;

export const RestaurantDecoreateButton = styled.button`
  background: none;
  border: none;
  display: flex;
  justify-self: right;
  &:hover {
    transform: scale(1.05);
  }
  > p {
    font-size: ${theme.fontSize.px21};
    font-family: "Freesentation-5Medium";
    margin-right: 10px;
  }
`;

export const RestaurantDecorateButton = styled.img`
  width: ${theme.fontSize.px23};
  height: ${theme.fontSize.px23};
`;

export const RestaurantSeatInfoWrapper = styled.div`
  border: 1px solid ${theme.color.gray};
  border-radius: 10px;
  height: 90%;
  margin: 1rem 0;
`;

export const RestaurantTableNumberInfo = styled.p`
  > span {
    color: ${theme.color.primary};
    font-size: 6.25rem;
  }

  font-size: 2rem;
  font-family: "Freesentation-5Medium";
  margin: 0 2rem;
`;

export const RestaurantTableInfoHr = styled.hr`
  margin: 0 1rem;
  background: ${theme.color.gray};
  border: 1px solid ${theme.color.gray};
`;

export const TableInfoWrapper = styled.div`
  margin: 1rem;
`;
export const ReservationInfoTitle = styled.p`
  font-size: ${theme.fontSize.px21};
  font-family: "Freesentation-5Medium";
  margin: 1rem 0 0.5rem 0;
`;

export const ReservationDetailContainer = styled.div`
  border: 1px solid ${theme.color.gray};
  border-radius: 10px;
  display: flex;
  flex-direction: row;
  justify-content: space-evenly;
  justify-ites: center;
  > * {
    text-align: center;
  }
`;

export const PayPriceWrapper = styled.p`
  font-size: ${theme.fontSize.px21};
  font-family: "Freesentation-5Medium";
`;

export const ReservationDetail = styled.div`
  display: flex;
  flex-direction: column;
  width: 100px;
  height: 70px;
  align-items: center;
  margin: 1rem;
  &:hover {
    transform: scale(1.05);
  }
`;

export const ReservationDetailImage = styled.img`
  width: 50px;
  height: 50px;
`;

export const ReservationDetailText = styled.p`
  font-size: ${theme.fontSize.px15};
`;

export const ReservationPriceContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-self: right;
  margin-top: 1rem;
  > * {
    margin: 0.5rem 0;
  }
`;

export const ReservationDetailButton = styled.button`
  background: white;
  border: 1.5px solid ${theme.color.primary};
  border-radius: 5px;
  font-size: ${theme.fontSize.px17};
  font-family: "Freesentation-5Medium";
  padding: 5px;
  &:hover {
    background-color: ${theme.color.primary};
    color: white;
  }
`;
