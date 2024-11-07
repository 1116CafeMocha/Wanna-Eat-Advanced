// src/components/CategorySidebar.tsx
import React, { useState } from 'react';
import { SidebarContainer, HeaderContainer, AddButton, CategoryItemsContainer } from '././CategorySidebarComponent.ts';
import CategoryItem from './CategoryItemComponent.tsx';

const CategorySidebar = () => {
  const [categories, setCategories] = useState([{ name: '메인메뉴' }, { name: '사이드' }, { name: '음료 / 주류' }]);

  const handleEditCategory = (index: number) => {
    console.log(`Editing category at index: ${index}`);
  };

  const handleDeleteCategory = (index: number) => {
    setCategories(categories.filter((_, i) => i !== index));
  };

  const handleAddCategory = () => {
    setCategories([...categories, { name: `새 카테고리 ${categories.length + 1}` }]);
  };

  return (
    <SidebarContainer>
      <HeaderContainer>
        <h3>카테고리</h3>
        <AddButton onClick={handleAddCategory}>카테고리 추가</AddButton>
      </HeaderContainer>
      
      <CategoryItemsContainer>
        {categories.map((category, index) => (
          <CategoryItem
            key={index}
            name={category.name}
            onEdit={() => handleEditCategory(index)}
            onDelete={() => handleDeleteCategory(index)}
          />
        ))}
      </CategoryItemsContainer>
    </SidebarContainer>
  );
};

export default CategorySidebar;
