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
  url: string | null;
  label: string;
  numberOfOrders: number;
}

interface WEMenuProps {
  images: ImageProps[];
  isBottom?: boolean;
  menuTotalSales: number;
}

const WEMenu: React.FC<WEMenuProps> = ({
  images,
  isBottom,
  menuTotalSales,
}) => {
  const isWorstMenu = images[1]?.numberOfOrders > images[0]?.numberOfOrders;
  return (
    <ImageWrapperStyled>
      {images.map((image, index) => (
        <ImageWithLabelStyled
          key={index}
          isWorst={(index === 0 && isWorstMenu) || isBottom === true}
        >
          <ImageStyled
            src={image.url || defaultMenuImg}
            alt={`image-${index}`}
          />
          <LabelStyled>{image.label}</LabelStyled>
          <NumberOfOrdersStyled>
            {((image.numberOfOrders / menuTotalSales) * 100).toFixed(2)} %
          </NumberOfOrdersStyled>
        </ImageWithLabelStyled>
      ))}
    </ImageWrapperStyled>
  );
};

export default WEMenu;
