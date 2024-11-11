import React from "react";
import { OverlayStyled, ContentStyled } from "./SeatDecorateModal.ts";
import ItemPalette from "../ItemPalette/ItemPalette.tsx";

interface ModalProps {
  onClose: () => void;
}

const SeatDecorateModal = ({ onClose }: ModalProps) => (
  <OverlayStyled onClick={onClose}>
    <ContentStyled onClick={(e) => e.stopPropagation()}>
      <div>
        <ItemPalette />
      </div>
    </ContentStyled>
  </OverlayStyled>
);

export default SeatDecorateModal;
