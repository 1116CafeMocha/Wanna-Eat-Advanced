import React from "react";
import {
  FloorSelectorStyled,
  FloorSelectorButtonStyled,
} from "./FloorSelector";

interface FloorSelectorProps {
  floors: number[];
  currentFloor: number;
  onFloorChange: (floor: number) => void;
}

const FloorSelector: React.FC<FloorSelectorProps> = ({
  floors,
  currentFloor,
  onFloorChange,
}) => {
  return (
    <FloorSelectorStyled>
      {floors.map((floor) => (
        <FloorSelectorButtonStyled
          key={floor}
          onClick={() => onFloorChange(floor)}
          isActive={currentFloor === floor}
        >
          {floor}층
        </FloorSelectorButtonStyled>
      ))}
    </FloorSelectorStyled>
  );
};

export default FloorSelector;
