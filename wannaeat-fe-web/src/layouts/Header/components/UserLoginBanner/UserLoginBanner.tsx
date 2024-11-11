import {
  UserLoginWrapper,
  UserRestaurantStyled,
  UserNicknameStyled,
  UserImg,
  UserIconWrapper,
  UserInfo,
  UserButtonIconImg,
} from "./UserLoginBanner";
import Profile from "../../../../assets/common/profile-image.svg";
import Notification from "../../../../assets/common/notification.svg";
import ArrowDown from "../../../../assets/common/arrow-down.svg";
import { useAppSelector } from "@/stores/store";
import { selectNickname, selectRestaurantName } from "@/stores/userSlice";

const UserLoginBanner = () => {
  const nickname = useAppSelector(selectNickname);
  const restaurantName = useAppSelector(selectRestaurantName);

  return (
    <UserLoginWrapper>
      <UserImg src={Profile} />
      <UserInfo>
        <UserNicknameStyled>{nickname}</UserNicknameStyled>
        <UserRestaurantStyled>{restaurantName} 사장님</UserRestaurantStyled>
      </UserInfo>
      <UserIconWrapper>
        <UserButtonIconImg src={Notification} />
        <UserButtonIconImg src={ArrowDown} />
      </UserIconWrapper>
    </UserLoginWrapper>
  );
};

export default UserLoginBanner;
