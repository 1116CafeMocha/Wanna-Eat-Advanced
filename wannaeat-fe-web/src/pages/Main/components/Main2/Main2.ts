import styled from "styled-components";
import theme from "@/styles/theme";

export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  background-color: #feb8b8;
  height: 100vh;
`;

export const MainTitleBanner = styled.div`
  margin: 4% 13% 0 0;
  padding: 4% 13% 0 15%;
`;

export const MainTitle = styled.div`
  font-size: 5rem;
  font-family: "Freesentation-6SemiBold";

  .highlight {
    color: #e74545;
    font-size: 5rem;
    font-family: "Freesentation-6SemiBold";
  }
`;
