import styled from '@emotion/styled';
import theme from 'style/common/theme';

export const RestaurantViewBox = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 10%;
  margin-bottom: 2%;
  width: 80%;
  height: 43%;
  background-color: ${theme.color.primary};
`;

export const WETabContainer = styled.div`
  position: -webkit-sticky;
  position: sticky;
  top: 41%;
  z-index: 10;
  background-color: ${theme.color.white};
`;

export const MenuContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 30%;
  overflow-y: auto;
  scrollbar-width: none;
  scroll-behavior: smooth;
  margin-top: 0%;
  margin-bottom: 20vh;
`;

export const MenuBox = styled.div`
  display: flex;
  flex-direction: row;
  width: 90%;
  margin: 2% 5%;
  border: 2px solid ${theme.color.disabled};
  border-radius: ${theme.borderRadius.px15};
`;

export const ImageBox = styled.div`
  overflow: hidden;
  left: 0;
  width: 7rem;
  height: 7rem;
  flex-shrink: 0;
`;

export const MenuImg = styled.img`
  src: ${(props) => props.src};
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  flex-shrink: 0;
  border-radius: ${theme.borderRadius.px15};
`;

export const MenuContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 4%;
`;

export const MenuName = styled.p`
  font-size: ${theme.fontSize.px13};
  font-weight: bold;
`;

export const MenuPrice = styled.p`
  font-size: ${theme.fontSize.px13};
  margin: 8px 0;
`;

export const MenuDescription = styled.p`
  font-size: ${theme.fontSize.px11};
`;

export const ButtonBox = styled.div`
  display: flex;
  position: fixed;
  bottom: 10%;
  left: 50%;
  transform: translateX(-50%);
  background-color: ${theme.color.white};
  width: 100%;
  padding: 1rem 0;

  @media (min-width: 480px) {
    width: 480px;
  }
`;
