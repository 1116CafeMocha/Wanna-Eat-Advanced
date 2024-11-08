import React, { useState } from 'react';
import { SidebarContainer, HeaderContainer, AddButton, CategoryItemsContainer, ConfirmButton, CancelButton, NewCategoryInput } from './CategorySidebarComponent.ts';
import CategoryItem from './CategoryItemComponent.tsx';
import Plus from '@/assets/menu/Plus.svg';

const CategorySidebar = () => {
  const [categories, setCategories] = useState([{ name: '메인메뉴' }, { name: '사이드' }, { name: '음료 / 주류' }]);
  const [isAdding, setIsAdding] = useState(false); 
  const [newCategoryName, setNewCategoryName] = useState(''); 

  const handleEditCategory = (index: number) => {
    console.log(`Editing category at index: ${index}`);
  };

  const handleDeleteCategory = (index: number) => {
    setCategories(categories.filter((_, i) => i !== index));
  };

  const handleAddCategory = () => {
    setIsAdding(true);
  };

  const handleConfirmAdd = () => {
    if (newCategoryName.trim()) {
      setCategories([...categories, { name: newCategoryName }]);
      setNewCategoryName('');
      setIsAdding(false);
    }
  };

  const handleCancelAdd = () => {
    setNewCategoryName('');
    setIsAdding(false);
  };

  return (
    <SidebarContainer>
      <HeaderContainer>
        <h3>카테고리</h3>
        <AddButton onClick={handleAddCategory}>
          <img src={Plus} alt="Add Category" />
        </AddButton>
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
        
        {isAdding && (
          <div style={{ display: 'flex', alignItems: 'center', marginTop: '1rem' }}>
            <NewCategoryInput
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="새 카테고리 이름"
            />
            <ConfirmButton onClick={handleConfirmAdd}>확인</ConfirmButton>
            <CancelButton onClick={handleCancelAdd}>취소</CancelButton>
          </div>
        )}
      </CategoryItemsContainer>
    </SidebarContainer>
  );
};

export default CategorySidebar;
