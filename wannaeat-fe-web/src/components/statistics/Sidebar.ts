import styled from "styled-components";
// import theme from "@/styles/theme.ts";

const SidebarStyled = styled.div`
  width: 60px;
  height: 90vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: fixed;
  left: 0;
  user-select: none;
`;

const SidebarFrameStyled = styled.img`
  width: 60px;
  height: 100%;
  position: fixed;
  user-select: none;
  pointer-events: none;
`;

const IconWrapperStyled = styled.div<{ selected: boolean }>`
  width: 2.563rem;
  height: 2.563rem;
  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 0.75rem;
  user-select: none;

  position: relative;

  &:hover .tooltip {
    visibility: visible;
    opacity: 1;
  }

  transition: transform 0.2s ease-in-out;
  background-color: ${({ selected }) => (selected ? "white" : "transparent")};
  &:hover {
    transform: scale(1.1);
  }

  margin-block: 30%;
  z-index: 1;
  cursor: pointer;
`;

const IconStyled = styled.img`
  user-select: none;
  pointer-events: none;
`;

const TooltipStyled = styled.div`
  visibility: hidden;
  position: absolute;
  left: calc(100% + 5px);
  background-color: #6991e2;
  color: white;
  padding: 5px 10px;
  border-radius: 5px;
  font-size: 0.8rem;
  font-weight: 500;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.3s ease;
`;

export {
  SidebarStyled,
  SidebarFrameStyled,
  IconWrapperStyled,
  IconStyled,
  TooltipStyled,
};
