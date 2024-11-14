import { Backend } from "./../../../../../node_modules/dnd-core/dist/interfaces.d";
import theme from "@/styles/theme";
import exp from "constants";
import styled from "styled-components";

interface ModalOverlayProps {
  isModalOpen: boolean;
}

export const RestaurantSeatContainer = styled.div`
  display: flex;
  flex-direction: row;
  padding: 1rem;
  height: 90%;
  justify-content: center;
  align-items: center;
  > * {
    margin: 1rem;
  }
`;

export const RestaurantSeatInfoContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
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
  justify-items: center;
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

export const DecoratePlzStyled = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  bottom: 0;
  width: 80%;
  height: 100%;
`;

export const ButtonContainerStyled = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
  justify-content: center;
  align-items: center;
  width: 80%;
  height: 80%;
  -webkit-user-drag: none;
  user-select: none;

  .speech-bubble {
    position: absolute;
    width: 100%;
    height: 100%;
    z-index: -1;
  }
`;

export const BubbleTextStyled = styled.div`
  font-size: ${theme.fontSize.px23};
  margin-bottom: 10%;
  -webkit-user-drag: none;
  user-select: none;
`;

export const BubbleTextWrapperStyled = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  margin-bottom: 11%;
`;

export const ManImageWrapperStyled = styled.div`
  margin-left: 10%;

  img {
    width: 400px;
    height: 400px;
    -webkit-user-drag: none;
    user-select: none;
  }
`;

export const ModalOverlayStyled = styled.div<ModalOverlayProps>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: fixed;
  margin: 0;
  left: 0;
  top: 0;
  z-index: 1000;
  background-color: rgba(0, 0, 0, 0.65);
  width: 100%;
  height: 100%;
  display: ${({ isModalOpen }) => {
    if (!isModalOpen) return "none";
  }};
`;

export const InfoFormStyled = styled.div``;

export const InputWrapperStyled = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

export const LabelStyled = styled.div`
  font-size: ${theme.fontSize.px11};
  font-weight: ${theme.fontWeight.bold};
  margin-block: 25px;

  @media (min-width: 480px) {
    font-size: ${theme.fontSize.px17};
    font-weight: ${theme.fontWeight.bold};
    margin-block: 35px;
  }
`;

export const InputFloorWrapperStyled = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;

  .floor-label {
    font-size: ${theme.fontSize.px11};
    font-weight: ${theme.fontWeight.bold};
    margin-left: 8px;
  }

  @media (min-width: 480px) {
    display: flex;
    flex-direction: row;
    align-items: center;

    .floor-label {
      font-size: ${theme.fontSize.px17};
      font-weight: ${theme.fontWeight.bold};
      margin-left: 10px;
    }
  }
`;

export const InputFloorStyled = styled.input`
  width: 5.75rem;
  height: 25px;
  border: 0.5px solid #d4d4d4;
  border-radius: 0.3rem;
  font-size: 0.813rem;
  padding: 0 10px;
  text-align: center;

  :active {
    outline-color: ${theme.color.primary};
    border-color: ${theme.color.primary};
  }

  :hover {
    outline-color: ${theme.color.primary};
    border-color: ${theme.color.primary};
  }

  :focus {
    outline-color: ${theme.color.primary};
    border-color: ${theme.color.primary};
  }

  @media (min-width: 480px) {
    width: 6.75rem;
    height: 30px;
    border: 0.5px solid #d4d4d4;
    border-radius: 0.3rem;
    font-size: 0.813rem;
    padding: 0 10px;
    text-align: center;

    :active {
      outline-color: ${theme.color.primary};
      border-color: ${theme.color.primary};
    }

    :hover {
      outline-color: ${theme.color.primary};
      border-color: ${theme.color.primary};
    }

    :focus {
      outline-color: ${theme.color.primary};
      border-color: ${theme.color.primary};
    }
  }
`;

export const SettingModalContainer = styled.div`
  background-color: ${theme.color.white};
  position: fixed;
  top: 25%;
  height: 40%;
  width: 80%;
  justify-self: center;

  border-radius: ${theme.borderRadius.default};
  padding: 0.5rem 0;

  @media (min-width: 480px) {
    width: 400px;
    justify-self: center;
  }

  justify-content: space-between;
`;

export const ButtonWrapper = styled.div`
  margin-top: auto;
`;

export const HrStyled = styled.hr`
  color: ${theme.color.primary};
  background: ${theme.color.primary};
  height: 2px;
  width: 100%;
  border: none;
  margin-bottom: 0.5rem;
  align-self: center;
`;

export const ModalTitleStyled = styled.div`
  font-size: ${theme.fontSize.px11};
  font-weight: ${theme.fontWeight.bold};
  height: 1.5rem;

  @media (min-width: 480px) {
    text-align: start;
    font-size: ${theme.fontSize.px13};

    font-weight: ${theme.fontWeight.bold};
    height: 1.5rem;
  }
`;

export const ModalContentWrapper = styled.div`
  z-index: ${theme.zIndex.modal};
  padding: 1rem;
`;
