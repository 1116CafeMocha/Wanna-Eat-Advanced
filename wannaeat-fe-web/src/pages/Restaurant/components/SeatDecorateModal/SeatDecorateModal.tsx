import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  OverlayStyled,
  ContentStyled,
  ComponentsWrapperStyled,
} from "./SeatDecorateModal.ts";
import ItemPalette from "../ItemPalette/ItemPalette.tsx";
import FloorSelector from "../FloorSelector/FloorSelector.tsx";
import GridCanvas from "../GridCanvas/GridCanvas.tsx";

interface ModalProps {
  onClose: () => void;
}

interface LocationState {
  dropdownId?: number;
  floor?: number;
}

const SeatDecorateModal = ({ onClose }: ModalProps) => {
  const location = useLocation();
  const { dropdownId, floor } = (location.state || {}) as LocationState;

  const gridSizes: Record<number, number> = {
    0: 5,
    1: 10,
    2: 15,
  };
  const [currentFloor, setCurrentFloor] = useState<number>(1);

  const gridC = gridSizes[dropdownId || 1];
  const gridR = gridSizes[dropdownId || 1];
  const floors = Array.from({ length: floor || 1 }, (_, i) => i + 1);

  return (
    <OverlayStyled onClick={onClose}>
      <ContentStyled onClick={(e) => e.stopPropagation()}>
        <ComponentsWrapperStyled>
          <ItemPalette />
          <FloorSelector
            floors={floors}
            currentFloor={currentFloor}
            onFloorChange={setCurrentFloor}
          />
          <GridCanvas
            currentFloor={currentFloor}
            gridColumns={gridC}
            gridRows={gridR}
            floorCnt={floor || 1}
          />
        </ComponentsWrapperStyled>
      </ContentStyled>
    </OverlayStyled>
  );
};

export default SeatDecorateModal;
