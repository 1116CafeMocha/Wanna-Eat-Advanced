import React from 'react';
import MenuItem from './MenuItemComponent.tsx';
import { MenuListContainer, HeaderContainer, AddButton, ItemsContainer } from './MenuListComponent.ts';

const MenuList = () => {
  const handleAddMenu = () => {
    console.log('메뉴 추가 버튼 클릭');
  };

  return (
    <MenuListContainer>
      <HeaderContainer>
        <h3>메뉴</h3>
        <AddButton onClick={handleAddMenu}>메뉴 추가</AddButton>
      </HeaderContainer>
      
      <ItemsContainer>
        <MenuItem name="찹스테이크" price="41,000원" description="4시간 숙성" />
        <MenuItem name="봉골레스파게티" price="21,000원" description="신선한 조개" />
        <MenuItem name="토마토해산물리조또" price="23,000원" description="신선한 해산물" />
        <MenuItem name="토마토해산물리조또" price="23,000원" description="신선한 해산물" />
      </ItemsContainer>
    </MenuListContainer>
  );
};

export default MenuList;
