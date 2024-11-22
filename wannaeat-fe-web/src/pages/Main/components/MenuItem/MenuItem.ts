import theme from "@/styles/theme";
import styled from "styled-components";

export const MenuItemContainer = styled.div`
  width: 15%;
  height: 90%;
  background: #fff7cc;
  border-radius: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.24);
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);

  &:hover {
    box-shadow: 0 14px 28px rgba(0, 0, 0, 0.25), 0 10px 10px rgba(0, 0, 0, 0.22);
  }
`;

export const MenuItemImg = styled.img`
  width: 150px;
  height: 150px;
  margin: 2rem 0;
`;

export const MenuItemTitle = styled.p`
  font-size: ${theme.fontSize.px21};
  font-family: "Freesentation-5Medium";
`;
