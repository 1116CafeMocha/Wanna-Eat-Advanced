import styled from "styled-components";
import theme from "@/styles/theme.ts";

const SettingModalContainer = styled.div`
  background-color: ${theme.color.white};
  position: fixed;
  top: 25%;
  height: 42%;
  width: 80%;
  justify-self: center;

  border-radius: ${theme.borderRadius.default};
  padding: 0.5rem 0;

  @media (min-width: 480px) {
    width: 400px;
  }

  justify-content: space-between;

  box-shadow: 0px 0px 4px 0px rgba(0, 0, 0, 0.25);
`;

const ButtonWrapper = styled.div`
  margin-top: auto;
`;

export { SettingModalContainer, ButtonWrapper };
