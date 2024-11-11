import styled from "styled-components";
import theme from "@/styles/theme.ts";

import SquareTableIcon from "@/assets/restaurant/table-square-disabled.svg?react";
import RoundTableIcon from "@/assets/restaurant/table-rounded-disabled.svg?react";
import RestroomIcon from "@/assets/restaurant/restroom.svg?react";
import CounterIcon from "@/assets/restaurant/cashier.svg?react";
import EntranceIcon from "@/assets/restaurant/door.svg?react";
import KitchenIcon from "@/assets/restaurant/kitchen.svg?react";

interface Item {
  itemType: string;
  label: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

const Items: Item[] = [
  {
    itemType: "square",
    label: "사각 테이블",
    icon: SquareTableIcon,
  },
  {
    itemType: "rounded",
    label: "원형 테이블",
    icon: RoundTableIcon,
  },
  {
    itemType: "restroom",
    label: "화장실",
    icon: RestroomIcon,
  },
  {
    itemType: "counter",
    label: "계산대",
    icon: CounterIcon,
  },
  {
    itemType: "entrance",
    label: "출입구",
    icon: EntranceIcon,
  },
  {
    itemType: "kitchen",
    label: "주방",
    icon: KitchenIcon,
  },
];

// Props interface for styled-components
interface ItemWrapperProps {
  x: number;
  y: number;
  svgWidth: number;
  svgHeight: number;
}

const SeatingMapStyled = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 60vh;
  height: 60vh;

  @media (min-width: 480px) {
    width: 60vh;
    height: 60vh;
  }
`;

const MapStyled = styled.div`
  position: relative;
  width: 80%;
  height: 80%;
  max-width: 395px;
  max-height: 395px;

  @media (min-width: 480px) {
    width: 100%;
    height: 100%;
    max-width: 480px;
  }
`;

const ItemWrapperStyled = styled.div<ItemWrapperProps>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: absolute;
  left: ${({ x }) => (x / 480) * 100}%;
  top: ${({ y }) => (y / 480) * 100}%;
  width: ${({ svgWidth }) => svgWidth}%;
  height: ${({ svgHeight }) => svgHeight}%;

  svg {
    width: 100%;
    height: 100%;
  }

  @media (min-width: 480px) {
    left: ${({ x }) => (x / 480) * 100}%;
    top: ${({ y }) => (y / 480) * 100}%;
    width: ${({ svgWidth }) => svgWidth}%;
    height: ${({ svgHeight }) => svgHeight}%;
  }
`;

const LabelStyled = styled.div`
  font-size: ${theme.fontSize.px13};
  font-weight: ${theme.fontWeight.default};
`;

const ModalContainerStyled = styled.div`
  display: flex;
  flex-direction: column;
  width: 180px;
  height: fit-content;
  margin-top: -20%;

  @media (min-width: 480px) {
    width: 200px;
    height: fit-content;
  }
`;

const TableInfoWrapperStyled = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  margin-top: 12%;
`;

const SeatLabelStyled = styled.div`
  width: 100%;
  font-size: ${theme.fontSize.px13};
  font-weight: ${theme.fontWeight.bold};

  @media (min-width: 480px) {
    font-size: ${theme.fontSize.px13};
  }
`;

const SeatValueStyled = styled.div`
  display: flex;
  align-items: center;
  width: 130%;
  font-size: ${theme.fontSize.px10};
  text-align: start;

  @media (min-width: 480px) {
    font-size: ${theme.fontSize.px13};
  }
`;

export {
  Items,
  SeatingMapStyled,
  MapStyled,
  ItemWrapperStyled,
  LabelStyled,
  TableInfoWrapperStyled,
  SeatLabelStyled,
  SeatValueStyled,
  ModalContainerStyled,
};
