import {
  RestaurantContainer,
  RestaurantInfoWrapper,
  RestaurantName,
  RestaurantManageButtonContainer,
  RestaurantManageButton,
  RestaurantInfoContainer,
} from "./Restaurant.ts";
<<<<<<< HEAD
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
=======
>>>>>>> 53f196511065b9ed604221960f2a43ca4eced3a9
import RestaurantSeat from "./components/RestaurantSeat/RestaurantSeat.tsx";
import RestaurantMenu from "../Menu/Menu.tsx";
import RestaurantInfo from "./components/RestaurantInfo/RestaurantInfo.tsx";
import { useDispatch, useSelector } from "react-redux";
<<<<<<< HEAD
import { useAppSelector } from "@/stores/store.ts";
import { selectRestaurantName } from "@/stores/userSlice.ts";
import { selectLogin } from "@/stores/loginSlice.ts";

=======
import { RootState, useAppSelector } from "@/stores/store.ts";
import { selectRestaurantName } from "@/stores/userSlice.ts";
import { setSelectedIndex } from "@/stores/myRestaurantSlice.ts";
>>>>>>> 53f196511065b9ed604221960f2a43ca4eced3a9
const Restaurant = () => {
  const dispatch = useDispatch();
  const restaurantName = useAppSelector(selectRestaurantName);
  const restaurantManageButtonTitles = {
    restaurant: {
      index: 0,
      name: "매장 현황",
      component: <RestaurantSeat />,
    },
    menu: {
      index: 1,
      name: "메뉴 관리",
      component: <RestaurantMenu />,
    },
    info: {
      index: 2,
      name: "매장 정보 수정",
      component: <RestaurantInfo />,
    },
  };
  const selectedIndex = useSelector(
    (state: RootState) => state.restaurant.selectedIndex
  );

  const handleRestaurnatManageButtonClick = (idx: number) => {
    dispatch(setSelectedIndex(idx));
  };

  const isLogin = useSelector(selectLogin);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLogin) {
      alert("로그인이 필요합니다!!");
      navigate("/login");
    }
  }, []);

  return (
    <RestaurantContainer>
      <RestaurantInfoWrapper>
        <RestaurantName>{restaurantName}</RestaurantName>
        <RestaurantManageButtonContainer>
          {Object.entries(restaurantManageButtonTitles).map(([key, value]) => (
            <RestaurantManageButton
              isSelected={selectedIndex === value.index}
              onClick={() => handleRestaurnatManageButtonClick(value.index)}
            >
              {value.name}
            </RestaurantManageButton>
          ))}
        </RestaurantManageButtonContainer>
      </RestaurantInfoWrapper>
      <RestaurantInfoContainer>
        {Object.values(restaurantManageButtonTitles)[selectedIndex].component}
      </RestaurantInfoContainer>
    </RestaurantContainer>
  );
};

export default Restaurant;
