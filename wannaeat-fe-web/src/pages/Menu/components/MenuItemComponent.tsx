import React from 'react';
import {
  MenuItemContainer,
  MenuItemImage,
  DeleteButton,
} from "./MenuItemComponent.ts";
import DeleteIcon from '@/assets/menu/Delete.svg';

interface MenuItemProps {
  id: number;
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
  onDelete: () => void;
}

const MenuItem: React.FC<MenuItemProps> = ({ id, name, category, price, description, image, onDelete }) => {
  return (
    <MenuItemContainer>
      <DeleteButton onClick={onDelete}>
        <img src={DeleteIcon} alt="Delete Menu" />
      </DeleteButton>
      <MenuItemImage src={image} alt={name} />
      <h4>{name}</h4>
      <p>ID: {id}</p>
      <p>Category: {category}</p>
      <p>{price}</p>
      <p>{description}</p>
    </MenuItemContainer>
  );
};

export default MenuItem;
