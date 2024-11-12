import React, { useEffect } from 'react';
import { MenuContainer } from "./Menu.ts";
import CategorySidebar from './components/CategorySidebarComponent.tsx';
import MenuList from './components/MenuListComponent.tsx';

const Menu = () => {

  useEffect(() => {
    
  }, []); 

  return (
    <MenuContainer>
        
      <div style={{ display: 'flex', gap: '3rem' }}>
        <CategorySidebar />
        <div style={{ flex: 1 }}>
          <MenuList />
        </div>
      </div>

    </MenuContainer>
  );
};

export default Menu;