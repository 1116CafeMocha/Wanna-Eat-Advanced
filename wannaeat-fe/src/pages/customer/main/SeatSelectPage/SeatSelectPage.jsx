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

const SeatSelectPage = () => {
  const location = useLocation();
  console.log('location.state: ', location.state);
  const token = location.state.token;
  const startTime = location.state.visitTime;
  const endTime = location.state.calculatedEndTime;
  console.log('startTime: ', startTime, 'endTime: ', endTime, 'token: ', token);

  const restaurantId = 29;

  const { setIsCarrot, setPageName, setIsShowLogo, setIsShowBackIcon } =
    useHeaderStore();
  useEffect(() => {
    setIsCarrot(false);
    setPageName('테이블 선택');
    setIsShowLogo(false);
    setIsShowBackIcon(false);
  }, []);

  const navigate = useNavigate();
  const [menuCategories, setMenuCategories] = useState([]);
  const [menusByCategory, setMenusByCategory] = useState([]);
  const [activeMenus, setActiveMenus] = useState([]);
  const [activeTab, setActiveTab] = useState(0);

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
        <WEButton size="long">입장하기</WEButton>
      </ButtonBox>
    </>
  );
};

export default SeatSelectPage;
