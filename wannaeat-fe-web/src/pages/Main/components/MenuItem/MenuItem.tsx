import { MenuItemContainer } from "./MenuItem";

type MenuItemProps = {
  item: {
    icon: string;
    title: string;
    path: string;
  };
};

const handleItemButtonClick = () => {};

const MenuItem = ({ item }: MenuItemProps) => {
  return (
    <MenuItemContainer onClick={handleItemButtonClick}>
      <img src={item.icon} />
      <p>{item.title}</p>
    </MenuItemContainer>
  );
};

export default MenuItem;
