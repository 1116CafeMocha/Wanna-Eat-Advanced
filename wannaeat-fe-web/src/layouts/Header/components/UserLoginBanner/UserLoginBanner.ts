import styled from "styled-components";
import theme from "../../../../styles/theme";

export const UserLoginWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  text-align: center;
  align-items: center;
  width: 18vw;
  background: white;
  border: 2px solid ${theme.color.gray};
  border-radius: 10px;
  height: 7vh;
  padding: 5px;
  z-index: 10001;
  position: relative;
`;

export const UserNicknameStyled = styled.p`
  font-size: ${theme.fontSize.px21};
  font-weight: bold;
`;

export const UserRestaurantStyled = styled.p`
  color: ${theme.color.primary};
`;
export const UserImg = styled.img``;
export const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  text-align: left;
`;
export const UserIconWrapper = styled.div``;
export const UserButtonIconImg = styled.img`
  margin: 5px;
  &:hover {
    transform: scale(1.25);
    transition: transform 0.3s ease;
  }
`;
