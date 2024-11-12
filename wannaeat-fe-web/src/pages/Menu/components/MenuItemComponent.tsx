import { MenuItemContainer, MenuItemImage } from "./MenuItemComponent.ts";

const MenuItem = ({ name, price, description, image }: { name: string; price: string; description: string; image: string }) => {
  return (
    <MenuItemContainer>
      <MenuItemImage src={image} alt={name} />
      <h4>{name}</h4>
      <p>{price}</p>
      <p>{description}</p>
    </MenuItemContainer>
  );
};

export default MenuItem;
