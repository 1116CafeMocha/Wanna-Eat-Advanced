import { MenuItemContainer, MenuItemImage } from "./MenuItemComponent.ts";

interface MenuItemProps {
  id: number;
  name: string;
  category: string; // 카테고리 이름 prop 추가
  price: string;
  description: string;
  image: string;
}

const MenuItem: React.FC<MenuItemProps> = ({ id, name, category, price, description, image }) => {
  return (
    <MenuItemContainer>
      <MenuItemImage src={image} alt={name} />
      <h4>{name}</h4>
      <p>ID: {id}</p> {/* menuId 표시 */}
      <p>Category: {category}</p> {/* 카테고리 이름 표시 */}
      <p>{price}</p>
      <p>{description}</p>
    </MenuItemContainer>
  );
};

export default MenuItem;
