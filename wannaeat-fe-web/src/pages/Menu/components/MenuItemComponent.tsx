import { MenuItemContainer, MenuItemImage } from "./MenuItemComponent.ts";

const MenuItem = ({ name, price, description }: { name: string; price: string; description: string }) => {
  return (
    <MenuItemContainer>
      <MenuItemImage />
      <h4>{name}</h4>
      <p>{price}</p>
      <p>{description}</p>
    </MenuItemContainer>
  );
};

export default MenuItem;
