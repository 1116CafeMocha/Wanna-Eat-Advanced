import React, { useState } from 'react';
import { MenuContainer } from "./Menu.ts";
import CategorySidebar from './components/CategorySidebarComponent.tsx';
import MenuList from './components/MenuListComponent.tsx';

const Menu = () => {
  const [selectedCategoryName, setSelectedCategoryName] = useState<string | null>(null);

  return (
    <MenuContainer>
      <div style={{ display: 'flex', gap: '3rem' }}>
        <CategorySidebar 
          selectedCategoryName={selectedCategoryName} // selectedCategoryName 전달
          onSelectCategory={setSelectedCategoryName} 
        />
        <div style={{ flex: 1 }}>
          <MenuList selectedCategoryName={selectedCategoryName} />
        </div>
      </div>
    </MenuContainer>
  );
};

export default Menu;
