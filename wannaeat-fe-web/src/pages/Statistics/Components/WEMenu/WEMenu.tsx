import React from "react";
import {
  ImageWrapperStyled,
  ImageStyled,
  LabelStyled,
  ImageWithLabelStyled,
  NumberOfOrdersStyled,
} from "./WEMenu.ts";
import defaultMenuImg from "@/assets/common/basic-menu.svg";

interface ImageProps {
  url?: string;
  label: string;
  numberOfOrders: number;
}

interface WEMenuProps {
  images: ImageProps[];
}

const WEMenu: React.FC<WEMenuProps> = ({ images }) => {
  const isWorstMenu = images[1]?.numberOfOrders > images[0]?.numberOfOrders;
  return (
    <ImageWrapperStyled>
      {images.map((image, index) => (
        <ImageWithLabelStyled key={index} isWorst={index === 0 && isWorstMenu}>
          <ImageStyled
            src={image.url || defaultMenuImg}
            alt={`image-${index}`}
          />
          <LabelStyled>{image.label}</LabelStyled>
          <NumberOfOrdersStyled>{image.numberOfOrders} %</NumberOfOrdersStyled>
        </ImageWithLabelStyled>
      ))}
    </ImageWrapperStyled>
  );
};

export default WEMenu;
