import styled from "styled-components";
import SquareTableIcon from "@/assets/restaurant/table-square.svg?react";
import RoundTableIcon from "@/assets/restaurant/table-rounded.svg?react";
import RestroomIcon from "@/assets/restaurant/restroom.svg?react";
import CounterIcon from "@/assets/restaurant/cashier.svg?react";
import EntranceIcon from "@/assets/restaurant/door.svg?react";
import KitchenIcon from "@/assets/restaurant/kitchen.svg?react";

interface PaletteItem {
  itemId: number;
  itemType: string;
  label: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

const paletteItems: PaletteItem[] = [
  {
    itemId: 1,
    itemType: "SQUARE",
    label: "사각 테이블",
    icon: SquareTableIcon,
  },
  {
    itemId: 2,
    itemType: "ROUNDED",
    label: "원형 테이블",
    icon: RoundTableIcon,
  },
  { itemId: 3, itemType: "RESTROOM", label: "화장실", icon: RestroomIcon },
  { itemId: 4, itemType: "COUNTER", label: "계산대", icon: CounterIcon },
  { itemId: 5, itemType: "ENTRANCE", label: "출입구", icon: EntranceIcon },
  { itemId: 6, itemType: "KITCHEN", label: "주방", icon: KitchenIcon },
];

interface StyledProps {
  isDragging?: boolean;
  disabled?: boolean;
}

const ItemPaletteContainerStyled = styled.div`
  display: flex;
  align-items: center;
  position: relative;
  width: 100%;
`;

const ItemPaletteStyled = styled.div`
  display: flex;
  position: relative;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 9vh;
  overflow-x: auto;
  overflow-y: hidden;
  background-color: transparent;
  border-bottom: 1px solid #ccc;
  scroll-snap-type: x mandatory;
  -ms-overflow-style: none;
  scrollbar-width: none;
  flex-wrap: nowrap;
  padding-block: 10px;
`;

const PaletteItemStyled = styled.div<StyledProps>`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 5px;
  text-align: center;
  width: 50px;
  height: 100%;
  flex: 0 0 auto;
  scroll-snap-align: start;
  opacity: ${(props) => (props.isDragging ? 0.5 : 1)};
  @media (min-width: 480px) {
    width: 80px;
    height: 100%;
  }
`;

const PaletteItemIconStyled = styled.div`
  width: 40px;
  height: 40px;
  cursor: grab;
  svg {
    width: 80%;
    height: 80%;
  }
  @media (min-width: 480px) {
    svg {
      width: 100%;
      height: 100%;
    }
  }
`;

const PaletteItemLabelStyled = styled.div`
  font-size: 0.55rem;
  user-select: none;
  @media (min-width: 480px) {
    font-size: 0.8rem;
    margin-top: 5px;
  }
`;

export {
  paletteItems,
  ItemPaletteStyled,
  PaletteItemStyled,
  PaletteItemIconStyled,
  PaletteItemLabelStyled,
  ItemPaletteContainerStyled,
};
