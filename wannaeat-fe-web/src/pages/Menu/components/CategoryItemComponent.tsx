// src/components/CategoryItem.tsx
import React from 'react';
import { CategoryItemContainer } from './CategoryItemComponent.ts';

interface CategoryItemProps {
  name: string;
  onEdit: () => void;
  onDelete: () => void;
}

const CategoryItem: React.FC<CategoryItemProps> = ({ name, onEdit, onDelete }) => {
  return (
    <CategoryItemContainer>
      <span>{name}</span>
      <div>
        <button onClick={onEdit}>✏️</button>
        <button onClick={onDelete}>🗑️</button>
      </div>
    </CategoryItemContainer>
  );
};

export default CategoryItem;
