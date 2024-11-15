import theme from "@/styles/theme";
import styled from "styled-components";

export const SubMenuContainer = styled.div`
  display: flex;
  position: absolute;
  flex-direction: row;
  z-index: 1000;
  margin-top: 10vh;
  width: 95%;
  background: rgba(255, 255, 255, 0.9);
  padding: 0 0 0 5%;
  animation: slideDown 0.3s ease forwards;

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const LogoStyled = styled.p<{ fontSize?: string }>`
  font-weight: 400;
  font-style: normal;
  visibility: hidden;
  font-size: ${(props) => props.fontSize || theme.fontSize.px25};

  span {
    color: black;
  }

  .highlight {
    font-family: "Pacifico", cursive;
    color: ${theme.color.primary};
    font-size: ${(props) => props.fontSize || theme.fontSize.px25};
  }

  font-family: "Pacifico", cursive;
  align-content: center;
`;

export const SubMenuWrapper = styled.div`
  margin: 0 3rem;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: background-color 0.3s ease-in-out;
  border-radius: 5px;
`;

export const EmptySubMenuWrapper = styled.div`
  margin: 0 3rem;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  visibility: hidden;
`;

export const SubMenuText = styled.p`
  font-size: ${theme.fontSize.px17};
  font-weight: bold;
  margin-bottom: 1.5rem;

  transition: color 0.3s ease-in-out;
  transition: transform 0.2s ease-in-out;

  &:hover {
    color: ${theme.color.primary};
    transform: scale(1.08);
  }
`;
