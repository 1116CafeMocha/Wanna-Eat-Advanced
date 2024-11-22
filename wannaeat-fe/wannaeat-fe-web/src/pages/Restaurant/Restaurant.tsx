import {
  RestaurantContainer,
  RestaurantInfoWrapper,
  RestaurantName,
  RestaurantManageButtonContainer,
  RestaurantManageButton,
  RestaurantInfoContainer,
} from "./Restaurant.ts";
import RestaurantSeat from "./components/RestaurantSeat/RestaurantSeat.tsx";
import RestaurantMenu from "../Menu/Menu.tsx";
import RestaurantInfo from "./components/RestaurantInfo/RestaurantInfo.tsx";
import { useDispatch, useSelector } from "react-redux";
import { selectRestaurantName } from "@/stores/userSlice.ts";

import { RootState, useAppSelector } from "@/stores/store.ts";
import { setSelectedIndex } from "@/stores/myRestaurantSlice.ts";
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

  return (
    <RestaurantContainer>
      <RestaurantInfoWrapper>
        <RestaurantName>{restaurantName}</RestaurantName>
        <RestaurantManageButtonContainer>
          {Object.entries(restaurantManageButtonTitles).map(([key, value]) => (
            <RestaurantManageButton
              key={value.index}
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
