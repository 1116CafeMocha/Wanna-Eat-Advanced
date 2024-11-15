import { useRef, useEffect } from "react";
import {
  DropdownContainer,
  DropdownLabelStyled,
  IconStyled,
  DropdownSelectOptions,
  DropdownSelectOption,
  DropdownWrapperStyled,
} from "./Dropdown";

import ArrowUp from "../../../assets/restaurant/arrow-up.svg";
import ArrowDown from "../../../assets/restaurant/arrow-down.svg";

// Props 타입 정의
interface DropdownProps {
  width: string;
  height: string;
  isShowOption: boolean;
  items: string[];
  selectedId: number;
  placeholder?: string;
  onOpen: () => void; // Dropdown을 열 때 호출할 함수
  onClose: () => void; // Dropdown을 닫을 때 호출할 함수
  onSelect: (index: number) => void;
}

const Dropdown: React.FC<DropdownProps> = ({
  width,
  height,
  isShowOption,
  items,
  selectedId,
  placeholder = "Select time",
  onOpen,
  onClose,
  onSelect,
}) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleLabelClick = () => {
    if (isShowOption) {
      onClose();
    } else {
      onOpen();
    }
  };

  const handleOptionClick = (index: number) => {
    onSelect(index);
    onClose(); // 옵션 선택 시 Dropdown을 닫기
  };

  const handleClickOutside = (e: MouseEvent) => {
    if (
      dropdownRef.current &&
      !dropdownRef.current.contains(e.target as Node)
    ) {
      onClose(); // Dropdown 바깥 클릭 시 닫기
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <DropdownContainer
      ref={dropdownRef}
      width={width}
      onClick={handleLabelClick}
    >
      <DropdownWrapperStyled>
        <DropdownLabelStyled height={height}>
          <div>{selectedId === -1 ? placeholder : items[selectedId]}</div>
          <IconStyled src={isShowOption ? ArrowUp : ArrowDown} />
        </DropdownLabelStyled>
        {isShowOption && (
          <DropdownSelectOptions isShowOption={isShowOption}>
            {items.map((item, index) => (
              <DropdownSelectOption
                height={height}
                key={index}
                onClick={() => handleOptionClick(index)}
              >
                {item}
              </DropdownSelectOption>
            ))}
          </DropdownSelectOptions>
        )}
      </DropdownWrapperStyled>
    </DropdownContainer>
  );
};

export default Dropdown;
