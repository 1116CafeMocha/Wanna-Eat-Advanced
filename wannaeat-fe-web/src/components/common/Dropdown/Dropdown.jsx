import { useRef, useEffect } from "react";
import {
  DropdownContainer,
  DropdownLabelStyled,
  IconStyled,
  DropdownSelectOptions,
  DropdownSelectOption,
} from "./Dropdown";

import ArrowUp from "../../../assets/restaurant/arrow-up.svg";
import ArrowDown from "../../../assets/restaurant/arrow-down.svg";

const Dropdown = ({
  width,
  height,
  isShowOption,
  items,
  selectedId,
  placeholder = "Select time",
  onToggle,
  onSelect,
}) => {
  const dropdownRef = useRef(null);

  const handleLabelClick = () => {
    onToggle();
  };

  const handleOptionClick = (index) => {
    if (onSelect) {
      onSelect(index); // Call the parent's onSelect with selected index
    }
  };

  const handleClickOutside = (e) => {
    if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
      onToggle();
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
      <DropdownLabelStyled height={height}>
        <div>{selectedId === -1 ? placeholder : items[selectedId]}</div>
        <IconStyled src={isShowOption ? ArrowUp : ArrowDown} />
      </DropdownLabelStyled>
      {isShowOption && (
        <DropdownSelectOptions>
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
    </DropdownContainer>
  );
};

export default Dropdown;
