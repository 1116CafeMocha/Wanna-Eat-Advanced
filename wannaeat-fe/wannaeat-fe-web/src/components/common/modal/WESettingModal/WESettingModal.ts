import styled from "styled-components";
import theme from "@/styles/theme.ts";

const SettingModalContainer = styled.div`
  background-color: ${theme.color.white};
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 400px;
  justify-self: center;

  border-radius: ${theme.borderRadius.default};
  padding: 0.5rem 0;

  justify-content: space-between;

  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);
  z-index: 1000;
`;

const ButtonWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  margin-top: auto;
`;

export { SettingModalContainer, ButtonWrapper };
