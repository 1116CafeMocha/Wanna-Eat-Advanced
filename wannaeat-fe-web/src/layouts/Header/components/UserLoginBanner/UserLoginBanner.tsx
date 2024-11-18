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
import {
  selectNickname,
  selectRestaurantName,
  updateNickname,
} from "@/stores/userSlice";
import { useEffect, useState } from "react";
import { getMyInfo } from "@/api/user/user";
import { useDispatch } from "react-redux";

interface UserLoginBannerProps {
  isShowAlarm: boolean;
  setIsShowAlarm: React.Dispatch<React.SetStateAction<boolean>>;
  isShowUser: boolean;
  setIsShowUser: React.Dispatch<React.SetStateAction<boolean>>;
}

const UserLoginBanner: React.FC<UserLoginBannerProps> = ({
  isShowAlarm,
  setIsShowAlarm,
  isShowUser,
  setIsShowUser,
}) => {
  const nickname = useAppSelector(selectNickname);
  const restaurantName = useAppSelector(selectRestaurantName);
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchUserInfo = async () => {
      const result = await getMyInfo();
      dispatch(updateNickname(result.data.data.nickname));
    };
    fetchUserInfo();
  }, []);

  const handleAlarmClick = () => {
    setIsShowAlarm(!isShowAlarm);
    console.log("showAlarm");
  };

  const handleUserClick = () => {
    setIsShowUser(!isShowUser);
  };
  return (
    <UserLoginWrapper>
      <UserImg src={Profile} />
      <UserInfo>
        <UserNicknameStyled>{nickname}</UserNicknameStyled>
        <UserRestaurantStyled>{restaurantName} 사장님</UserRestaurantStyled>
      </UserInfo>
      <UserIconWrapper>
        <UserButtonIconImg src={Notification} onClick={handleAlarmClick} />
        <UserButtonIconImg src={ArrowDown} onClick={handleUserClick} />
      </UserIconWrapper>
    </UserLoginWrapper>
  );
};

export default UserLoginBanner;
