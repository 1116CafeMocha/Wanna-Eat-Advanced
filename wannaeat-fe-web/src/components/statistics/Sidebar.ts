import styled from "styled-components";
// import theme from "@/styles/theme.ts";

const SidebarStyled = styled.div`
  width: 65px;
  height: 100vh;
  display: flex;
  align-items: center;
`;

const SidebarFrameStyled = styled.img`
  width: 60px;
  height: 100%;
  margin-top: 10vh;
  position: fixed;
  user-select: none;
  pointer-events: none;
`;

export { SidebarStyled, SidebarFrameStyled };
