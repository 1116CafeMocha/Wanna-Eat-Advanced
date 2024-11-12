import React, { useState, useEffect } from 'react';
import MenuItem from './MenuItemComponent.tsx';
import { MenuListContainer, HeaderContainer, AddButton, ItemsContainer } from './MenuListComponent.ts';
import MenuModal from '../modals/MenuAddModal.tsx';
import Plus from '@/assets/menu/Plus.svg';
import { fetchMenuListByRestaurant, createMenu, fetchCategories } from '@/api/menu/menu.ts';

interface Menu {
  menuId: number;
  menuName: string;
  menuPrice: number;
  menuDescription: string;
  menuImage: string;
}

interface CategoryWithId {
  menuCategoryId: number;
  menuCategoryName: string;
}

interface CategoryWithoutId {
  menuCategoryName: string;
  menuDetailResponseDtos: Menu[];
}

const MenuList: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [menus, setMenus] = useState<(Menu & { menuCategoryName: string })[]>([]);
  const [categories, setCategories] = useState<CategoryWithId[]>([]);

  const loadMenus = async () => {
    try {
      const menuData: CategoryWithoutId[] = await fetchMenuListByRestaurant();
      const flattenedMenus = menuData.flatMap((category) =>
        category.menuDetailResponseDtos.map((menu) => ({
          ...menu,
          menuCategoryName: category.menuCategoryName,
        }))
      );
      setMenus(flattenedMenus);
    } catch (error) {
      console.error("Failed to fetch menu list:", error);
    }
  };

  const loadCategories = async () => {
    try {
      const categoryData: CategoryWithId[] = await fetchCategories();
      setCategories(categoryData);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  };

  useEffect(() => {
    loadMenus();
    loadCategories();
  }, []);

  const handleAddMenu = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleMenuSubmit = async (newMenu: { menuName: string; menuPrice: number; menuDescription: string; menuImage: File | null; menuCategoryId: number }) => {
    try {
      await createMenu(
        {
          menuName: newMenu.menuName,
          menuPrice: newMenu.menuPrice,
          menuDescription: newMenu.menuDescription,
          menuCategoryId: newMenu.menuCategoryId,
        },
        newMenu.menuImage
      );

      await loadMenus();
      setIsModalOpen(false);
    } catch (error) {
      console.error("Failed to add menu:", error);
    }
  };

  return (
    <MenuListContainer>
      <HeaderContainer>
        <h3>메뉴</h3>
        <AddButton onClick={handleAddMenu}>
          <img src={Plus} alt="Add Menu" />
        </AddButton>
      </HeaderContainer>
      
      <ItemsContainer>
        {menus.map((menu) => (
          <MenuItem
            key={menu.menuId}
            id={menu.menuId}
            name={menu.menuName}
            category={menu.menuCategoryName}
            price={`${menu.menuPrice}원`}
            description={menu.menuDescription}
            image={menu.menuImage}
          />
        ))}
      </ItemsContainer>

      {isModalOpen && (
        <MenuModal onClose={handleModalClose} onSubmit={handleMenuSubmit} categories={categories} />
      )}
    </MenuListContainer>
  );
};

export default MenuList;
