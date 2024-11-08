import React, { useState } from 'react';
import MenuItem from './MenuItemComponent.tsx';
import { MenuListContainer, HeaderContainer, AddButton, ItemsContainer } from './MenuListComponent.ts';
import MenuModal from '../modals/MenuAddModal.tsx';
import Plus from '@/assets/menu/Plus.svg';

interface Menu {
  name: string;
  price: string;
  description: string;
}

const MenuList: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [menus, setMenus] = useState<Menu[]>([
    { name: "찹스테이크", price: "41,000원", description: "4시간 숙성" },
    { name: "봉골레스파게티", price: "21,000원", description: "신선한 조개" },
    { name: "토마토해산물리조또", price: "23,000원", description: "신선한 해산물" }
  ]);

  const handleAddMenu = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleMenuSubmit = (newMenu: Menu) => {
    setMenus([...menus, newMenu]);
    setIsModalOpen(false);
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
        {menus.map((menu, index) => (
          <MenuItem
            key={index}
            name={menu.name}
            price={menu.price}
            description={menu.description}
          />
        ))}
      </ItemsContainer>

      {isModalOpen && (
        <MenuModal onClose={handleModalClose} onSubmit={handleMenuSubmit} />
      )}
    </MenuListContainer>
  );
};

export default MenuList;
