import { useLocation } from 'react-router-dom';
import useHeaderStore from 'stores/common/useHeaderStore';
import { useEffect, useState } from 'react';
import { getRestaurantMenus } from 'api/customer/restaurant.js';
import { useNavigate } from 'react-router-dom';
import WETab from 'component/common/tab/WETab/WETab.jsx';
import {
  RestaurantViewBox,
  WETabContainer,
  MenuContainer,
  MenuBox,
  ImageBox,
  MenuImg,
  MenuContentContainer,
  MenuName,
  MenuPrice,
  MenuDescription,
  ButtonBox,
} from './SeatSelectPage';
import WEButton from 'component/common/button/WEButton/WEButton.jsx';
import { getTables } from 'api/customer/guest.js';

const SeatSelectPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  console.log('location.state: ', location.state);
  const token = location.state.token;
  const startTime = location.state.visitTime;
  const endTime = location.state.calculatedEndTime;
  // const restaurantId = location.state.restaurantId;
  const restaurantId = 29;
  const date = new Date().toISOString().split('T')[0];

  const [menuCategories, setMenuCategories] = useState([]);
  const [menusByCategory, setMenusByCategory] = useState([]);
  const [activeMenus, setActiveMenus] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [availableTable, setAvailableTable] = useState(null);

  const { setIsCarrot, setPageName, setIsShowLogo, setIsShowBackIcon } =
    useHeaderStore();

  useEffect(() => {
    setIsCarrot(false);
    setPageName('테이블 선택');
    setIsShowLogo(false);
    setIsShowBackIcon(false);
  }, []);

  useEffect(() => {
    const fetchTables = async () => {
      const response = await getTables(
        restaurantId,
        token,
        date,
        startTime,
        endTime
      );
      setAvailableTable(response.data.data);
      console.log('tables: ', availableTable); // [1, 4, 5, 6, 7]
    };
    fetchTables();
  }, []);

  useEffect(() => {
    const fetchRestaurantInfo = async () => {
      const response = await getRestaurantMenus(restaurantId);
      console.log('menuData', response.data.menuListByCategoryResponseDtos);
      const menuData = response.data.menuListByCategoryResponseDtos;

      setMenuCategories(menuData.map((item) => item.menuCategoryName));
      setMenusByCategory(menuData);

      if (menuData.length > 0) {
        setActiveMenus(menuData[0].menuDetailResponseDtos);
      }
    };

    fetchRestaurantInfo();
  }, []);

  useEffect(() => {
    if (menusByCategory.length > 0 && menusByCategory[activeTab]) {
      setActiveMenus(menusByCategory[activeTab].menuDetailResponseDtos);
    }
  }, [activeTab, menusByCategory]);

  const handleEnterClick = () => {};

  return (
    <>
      <RestaurantViewBox />
      <WETabContainer>
        <WETab
          tabs={menuCategories}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </WETabContainer>
      <MenuContainer>
        {activeMenus &&
          activeMenus.map((menu, index) => (
            <MenuBox key={index}>
              <ImageBox key={menu.menuId}>
                <MenuImg
                  src={menu.menuImage ? menu.menuImage : ''}
                  alt={menu.menuName}
                  width="100"
                />
              </ImageBox>
              <MenuContentContainer>
                <MenuName>{menu.menuName}</MenuName>
                <MenuPrice>{menu.menuPrice}원</MenuPrice>
                <MenuDescription>{menu.menuDescription}</MenuDescription>
              </MenuContentContainer>
            </MenuBox>
          ))}
      </MenuContainer>
      <ButtonBox>
        <WEButton size="long" onClick={handleEnterClick}>
          입장하기
        </WEButton>
      </ButtonBox>
    </>
  );
};

export default SeatSelectPage;
