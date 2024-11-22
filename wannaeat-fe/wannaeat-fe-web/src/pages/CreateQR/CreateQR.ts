import styled from "styled-components";
import theme from "@/styles/theme";

export const CreateQRPageContainer = styled.div`
  display: grid;
  grid-template-rows: repeat(4, 1fr);
  width: 100%;
  height: 100vh;
  background: ${theme.color.primary};
`;

export const CreateQRPageLogo = styled.img`
  grid-row: 2;
  width: 14rem;
  margin: 0 auto;
`;

export const CreateQRPageTitle = styled.p`
  grid-row: 3;
  font-size: 3.75rem;
  font-weight: 900;
  color: white;
  margin: 2% auto;
`;

export const EnterButton = styled.button`
  display: inline-grid;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  grid-row: 4;
  border: none;
  border-radius: 0.313rem;
  background: ${theme.color.white};
  color: ${theme.color.primary};
  width: 18rem;
  height: 4rem;
  cursor: pointer;
  transition: background-color 0.3s ease, box-shadow 0.3s ease;

  /* CSS 우선순위 강화 */
  &:hover {
    background-color: #f5f5f5 !important; /* !important 사용하여 우선순위 증가 */
    box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
    transform: scale(1.05); /* 살짝 확대 효과 추가 */
  }

  @media (min-width: 480px) {
    width: 20rem;
    height: 4rem;
  }
`;

export const EnterTitle = styled.p`
  /* margin-left: 1rem; */
  font-size: 1.2rem;
  font-family: "Roboto", sans-serif;
  font-weight: 500;
  font-style: normal;
  white-space: nowrap;

  @media (min-width: 480px) {
    font-size: 1.5rem;
  }
`;

export const BackIconImg = styled.img`
  position: fixed;
  width: 3rem;
  height: 3rem;
  left: 5%;
  top: 5%;
  cursor: pointer;
  &:hover {
    transform: scale(1.25);
    transition: transform 0.3s ease;
  }
`;
