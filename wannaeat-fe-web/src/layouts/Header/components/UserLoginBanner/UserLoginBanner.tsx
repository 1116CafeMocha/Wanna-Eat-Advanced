import { UserLoginWrapper, UserNicknameStyled } from "./UserLoginBanner";

type UserLoginBannerProps = {
  nickname: string;
};
const UserLoginBanner = ({ nickname }: UserLoginBannerProps) => {
  return (
    <UserLoginWrapper>
      <UserNicknameStyled>{nickname}</UserNicknameStyled>
    </UserLoginWrapper>
  );
};

export default UserLoginBanner;
