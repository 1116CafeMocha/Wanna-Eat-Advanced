import {
  UserLoginWrapper,
  UserNicknameStyled,
  UserImg,
  UserIconWrapper,
  UserInfo,
  UserButtonIconImg,
} from "./UserLoginBanner";
import Profile from "../../../../assets/common/profile-image.svg";
import Notification from "../../../../assets/common/notification.svg";
import ArrowDown from "../../../../assets/common/arrow-down.svg";

type UserLoginBannerProps = {
  nickname: string;
};
const UserLoginBanner = ({ nickname }: UserLoginBannerProps) => {
  return (
    <UserLoginWrapper>
      <UserImg src={Profile} />
      <UserInfo>
        <UserNicknameStyled>{nickname}</UserNicknameStyled>
      </UserInfo>
      <UserIconWrapper>
        <UserButtonIconImg src={Notification} />
        <UserButtonIconImg src={ArrowDown} />
      </UserIconWrapper>
    </UserLoginWrapper>
  );
};

export default UserLoginBanner;
