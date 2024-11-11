import styled from "styled-components";
import theme from "@/styles/theme";

export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: #74d4ee;
  height: 100vh;
`;

export const MainTitleBanner = styled.div`
  margin: 14% 3% 0 0;
  padding: 10% 3% 0 50%;
`;

export const MainTitle = styled.div`
  font-size: 5rem;
  font-family: "Freesentation-6SemiBold";
  color: ${theme.color.white};

  .highlight {
    color: #474747;
    font-size: 5rem;
    font-family: "Freesentation-6SemiBold";
  }
`;

export const MainSubTitle = styled.p`
  margin: 3% 0;
  font-size: ${theme.fontSize.px30};
  font-family: "Freesentation-6SemiBold";
  color: #474747;
`;

export const StyledButton = styled.button`
  display: flex;
  align-items: center;
  padding: 0.5rem 2rem;
  background-color: #1da4d9;
  color: ${theme.color.white};
  border: none;
  border-radius: 10px;
  font-size: ${theme.fontSize.px21};
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #0056b3;
  }
`;
