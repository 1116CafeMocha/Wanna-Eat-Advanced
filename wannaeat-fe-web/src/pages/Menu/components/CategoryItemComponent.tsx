// src/components/CategoryItem.tsx
import React from 'react';
import { CategoryItemContainer, IconButton, ButtonGroup } from './CategoryItemComponent.ts';
import Edit from '@/assets/menu/Edit.svg';
import Delete from '@/assets/menu/Delete.svg';

interface CategoryItemProps {
  name: string;
  onEdit: () => void;
  onDelete: () => void;
}

const CategoryItem: React.FC<CategoryItemProps> = ({ name, onEdit, onDelete }) => {
  return (
    <CategoryItemContainer>
      <span>{name}</span>
      <ButtonGroup>
        <IconButton onClick={onEdit}>
          <img src={Edit} alt="Edit" />
        </IconButton>
        <IconButton onClick={onDelete}>
          <img src={Delete} alt="Delete" />
        </IconButton>
      </ButtonGroup>
    </CategoryItemContainer>
  );
};

export default CategoryItem;