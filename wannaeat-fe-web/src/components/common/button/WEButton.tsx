import React from "react";
import ButtonStyled from "./WEButton.ts";

type SizeType = "long" | "venti" | "medium" | "modal" | "short" | "menu";

type WEButtonProps = {
  children: React.ReactNode;
  size?: SizeType;
  width?: string;
  height?: string;
  backgroundColor?: string;
  fontSize?: string;
  color?: string;
  activeColor?: string;
  outlined?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  miniOutlined?: boolean;
  fontWeight?: number;
  borderColor?: string;
};

const Button = ({
  children,
  size = "long",
  width,
  height,
  backgroundColor,
  fontSize,
  color,
  activeColor,
  outlined = false,
  disabled = false,
  onClick,
  miniOutlined,
  fontWeight,
  borderColor,
}: WEButtonProps) => {
  return (
    <ButtonStyled
      size={size}
      width={width}
      height={height}
      backgroundColor={backgroundColor}
      fontSize={fontSize}
      color={color}
      activeColor={activeColor}
      $outlined={outlined}
      disabled={disabled}
      onClick={onClick}
      miniOutlined={miniOutlined}
      fontWeight={fontWeight}
      borderColor={borderColor}
    >
      {children}
    </ButtonStyled>
  );
};

export default Button;
