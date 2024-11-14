import {
  RestaurantContainer,
  RestaurantInfoWrapper,
  RestaurantName,
  RestaurantManageButtonContainer,
  RestaurantManageButton,
  RestaurantInfoContainer,
} from "./Restaurant.ts";
import { useState } from "react";
import RestaurantSeat from "./components/RestaurantSeat/RestaurantSeat.tsx";
import RestaurantMenu from "../Menu/Menu.tsx";
import RestaurantInfo from "./components/RestaurantInfo/RestaurantInfo.tsx";
import { useDispatch } from "react-redux";
import { useAppSelector } from "@/stores/store.ts";
import { selectRestaurantName } from "@/stores/userSlice.ts";
const Restaurant = () => {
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
  const [selectedIdx, setSelectedIdx] = useState(0);

  const handleRestaurnatManageButtonClick = (idx: number) => {
    setSelectedIdx(idx);
  };
  return (
    <RestaurantContainer>
      <RestaurantInfoWrapper>
        <RestaurantName>{restaurantName}</RestaurantName>
        <RestaurantManageButtonContainer>
          {Object.entries(restaurantManageButtonTitles).map(([key, value]) => (
            <RestaurantManageButton
              isSelected={selectedIdx === value.index}
              onClick={() => handleRestaurnatManageButtonClick(value.index)}
            >
              {value.name}
            </RestaurantManageButton>
          ))}
        </RestaurantManageButtonContainer>
      </RestaurantInfoWrapper>
      <RestaurantInfoContainer>
        {Object.values(restaurantManageButtonTitles)[selectedIdx].component}
      </RestaurantInfoContainer>
    </RestaurantContainer>
  );
};

export default Restaurant;
