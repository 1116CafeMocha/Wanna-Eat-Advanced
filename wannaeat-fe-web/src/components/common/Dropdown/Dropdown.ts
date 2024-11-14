import styled from "styled-components";
import theme from "../../../styles/theme";

// Props 타입 정의
interface DropdownContainerProps {
  width: string;
}

interface DropdownLabelProps {
  height: string;
}

interface DropdownSelectOptionsProps {
  isShowOption: boolean;
}

interface DropdownSelectOptionProps {
  height: string;
  width: string;
}

const DropdownContainer = styled.div<DropdownContainerProps>`
  position: relative;
  width: ${(props) => props.width};
  margin: 0 auto;
`;

const DropdownLabelStyled = styled.div<DropdownLabelProps>`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  height: ${(props) => props.height};
  background-color: ${theme.color.white};
  font-size: ${theme.fontSize.px11};
  border-radius: 0.3rem;
  border: 0.5px solid ${theme.color.disabled};
  padding: 0 10px;
  color: ${theme.color.info};
  align-items: center;
`;

const IconStyled = styled.img`
  width: 14px;
  height: 14px;
`;

const DropdownSelectOptions = styled.ul<DropdownSelectOptionsProps>`
  display: ${(props) => (props.isShowOption ? "block" : "none")};
  max-height: 93px;
  overflow-y: auto;
  width: 100%;
  padding-inline-start: 0;
`;

const DropdownSelectOption = styled.li<DropdownSelectOptionProps>`
  position: relative;
  height: ${(props) => props.height};
  background-color: ${theme.color.white};
  font-size: ${theme.fontSize.px13};
  list-style: none;
  border-radius: 0.3rem;
  border: 0.5px solid ${theme.color.disabled};
  padding: 0 10px;
  color: ${theme.color.info};
  align-content: center;
  width: ${(props) => props.width};
  &:hover {
    color: ${theme.color.white};
    background-color: ${theme.color.primary};
  }
`;

export {
  DropdownContainer,
  DropdownLabelStyled,
  IconStyled,
  DropdownSelectOptions,
  DropdownSelectOption,
};
