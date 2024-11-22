import React from "react";
import { useRef } from "react";
import { useDrag } from "react-dnd";
import {
  paletteItems,
  ItemPaletteContainerStyled,
  ItemPaletteStyled,
  PaletteItemStyled,
  PaletteItemIconStyled,
  PaletteItemLabelStyled,
} from "./ItemPalette.ts";

interface PaletteItemProps {
  item: {
    itemId: number;
    itemType: string;
    label: string;
    icon: React.ComponentType;
  };
}

const ItemPalette = () => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  return (
    <ItemPaletteContainerStyled>
      <ItemPaletteStyled ref={scrollRef}>
        {paletteItems.map((item) => (
          <PaletteItem key={item.itemId} item={item} />
        ))}
      </ItemPaletteStyled>
    </ItemPaletteContainerStyled>
  );
};

const PaletteItem = ({ item }: PaletteItemProps) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "PALETTE_ITEM",
    item: {
      itemId: item.itemId,
      itemType: item.itemType,
      type: "PALETTE_ITEM",
    },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
  }));

  return (
    <PaletteItemStyled $isDragging={isDragging}>
      <PaletteItemIconStyled ref={drag}>
        <item.icon />
      </PaletteItemIconStyled>
      <PaletteItemLabelStyled>{item.label}</PaletteItemLabelStyled>
    </PaletteItemStyled>
  );
};

export default ItemPalette;
