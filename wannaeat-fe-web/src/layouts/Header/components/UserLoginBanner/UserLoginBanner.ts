import styled from "styled-components";
import theme from "../../../../styles/theme";

export const UserLoginWrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  text-align: center;
  align-items: center;
  width: 13vw;
  background: white;
  border: 2px solid ${theme.color.gray};
  border-radius: 10px;
  height: 7vh;
  padding: 5px;
`;

export const UserNicknameStyled = styled.p`
  font-size: ${theme.fontSize.px25};
`;

export const UserImg = styled.img``;
export const UserInfo = styled.div``;
export const UserIconWrapper = styled.div``;
export const UserButtonIconImg = styled.img`
  margin: 5px;
`;
