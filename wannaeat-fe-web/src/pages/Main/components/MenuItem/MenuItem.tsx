import { MenuItemContainer, MenuItemImg, MenuItemTitle } from "./MenuItem";
import Menu from "../../../../assets/common/main/menu.svg";
import Reservation from "../../../../assets/common/main/reservation.svg";
import Statistics from "../../../../assets/common/main/statistics.svg";
import Store from "../../../../assets/common/main/store.svg";
import Time from "../../../../assets/common/main/time.svg";

const itemImage = {
  reservation: Reservation,
  menu: Menu,
  statistics: Statistics,
  store: Store,
  time: Time,
};

type MenuItemProps = {
  item: {
    icon: keyof typeof itemImage;
    title: string;
    path: string;
  };
};

const handleItemButtonClick = () => {};

const MenuItem = ({ item }: MenuItemProps) => {
  return (
    <MenuItemContainer onClick={handleItemButtonClick}>
      <MenuItemImg src={itemImage[item.icon]} />
      <MenuItemTitle>{item.title}</MenuItemTitle>
    </MenuItemContainer>
  );
};

export default MenuItem;
