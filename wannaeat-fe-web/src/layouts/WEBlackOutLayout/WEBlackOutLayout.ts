import theme from "@/styles/theme";
import styled from "styled-components";

const BlackOutLayoutStyled = styled.div<{ isModalVisible: boolean }>`
  position: fixed;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: ${theme.zIndex.blackLayout};
  background-color: rgba(0, 0, 0, 0.65);
  width: 100vw;
  height: 100%;
  display: ${({ isModalVisible }) => {
    if (!isModalVisible) return "none";
  }};
`;

export default BlackOutLayoutStyled;
