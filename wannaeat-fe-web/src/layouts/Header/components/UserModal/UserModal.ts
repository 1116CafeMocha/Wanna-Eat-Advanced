import theme from "@/styles/theme";
import styled from "styled-components";

export const UserModalContainer = styled.div`
  display: flex;
  flex-direction: column;
  position: absolute;
  top: 9vh;
  right: 15%;
  width: 10%;
  max-height: 70vh;
  padding: 20px;
  background-color: ${theme.color.white};
  border: 1px solid ${theme.color.disabled};
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  border-radius: 10px;
  z-index: 100000;
  overflow-y: auto;
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

export const UserModalButton = styled.button`
  background: none;
  border: 1px solid #c0c0c0;
  border-radius: 5px;
  padding: 5px;
  margin: 5px;
`;
