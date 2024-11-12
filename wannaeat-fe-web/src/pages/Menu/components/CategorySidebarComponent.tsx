import React, { useState, useEffect } from 'react';
import {
  SidebarContainer,
  HeaderContainer,
  AddButton,
  CategoryItemsContainer,
  ConfirmButton,
  CancelButton,
  NewCategoryInput,
} from './CategorySidebarComponent';
import CategoryItem from './CategoryItemComponent.tsx';
import Plus from '@/assets/menu/Plus.svg';
import { fetchCategories, createCategory, updateCategory, deleteCategory } from '@/api/menu/menu.ts';

interface CategorySidebarProps {
  selectedCategoryName: string | null;
  onSelectCategory: (categoryName: string) => void;
}

interface Category {
  menuCategoryId: number;
  menuCategoryName: string;
}

const CategorySidebar: React.FC<CategorySidebarProps> = ({ selectedCategoryName, onSelectCategory }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [editingCategoryId, setEditingCategoryId] = useState<number | null>(null);
  const [editingCategoryName, setEditingCategoryName] = useState('');

  const loadCategories = async () => {
    try {
      const fetchedCategories = await fetchCategories();
      setCategories(fetchedCategories);
    } catch (error) {
      console.error("Failed to load categories:", error);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleAddCategory = () => {
    setIsAdding(true);
  };

  const handleConfirmAdd = async () => {
    if (newCategoryName.trim()) {
      try {
        await createCategory(newCategoryName);
        await loadCategories(); 
        setNewCategoryName('');
        setIsAdding(false);
      } catch (error) {
        console.error("Failed to add category:", error);
      }
    }
  };

  const handleEditCategory = (categoryId: number, categoryName: string) => {
    setEditingCategoryId(categoryId);
    setEditingCategoryName(categoryName);
  };

  const handleCancelEdit = () => {
    setEditingCategoryId(null);
    setEditingCategoryName('');
  };

  const handleConfirmEdit = async (categoryId: number) => {
    if (editingCategoryName.trim()) {
      try {
        await updateCategory(categoryId, editingCategoryName);
        await loadCategories();
        handleCancelEdit();
      } catch (error) {
        console.error("Failed to update category:", error);
      }
    }
  };

  const handleDeleteCategory = async (categoryId: number) => {
    try {
      await deleteCategory(categoryId);
      await loadCategories();
    } catch (error) {
      console.error("Failed to delete category:", error);
    }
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
        {categories.map((category) => (
          <CategoryItem
            key={category.menuCategoryId}
            name={category.menuCategoryName}
            onClick={() => onSelectCategory(category.menuCategoryName)}
            isSelected={selectedCategoryName === category.menuCategoryName}
            isEditing={editingCategoryId === category.menuCategoryId}
            editingName={editingCategoryName}
            onEdit={() => handleEditCategory(category.menuCategoryId, category.menuCategoryName)}
            onEditChange={(newName) => setEditingCategoryName(newName)}
            onConfirmEdit={() => handleConfirmEdit(category.menuCategoryId)}
            onCancelEdit={handleCancelEdit}
            onDelete={() => handleDeleteCategory(category.menuCategoryId)}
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
            <CancelButton onClick={() => setIsAdding(false)}>취소</CancelButton>
          </div>
        )}
      </CategoryItemsContainer>
    </SidebarContainer>
  );
};

export default CategorySidebar;
