import { useNavigate } from "react-router-dom";
import {
  SubMenuContainer,
  EmptySubMenuWrapper,
  SubMenuWrapper,
  SubMenuText,
  LogoStyled,
} from "./SubMenu";
import { useDispatch } from "react-redux";
import { setSelectedIndex } from "@/stores/myRestaurantSlice";

interface SubMenuProps {
  setIsHovering: (isHovering: boolean) => void;
}
const SubMenu = ({ setIsHovering }: SubMenuProps) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleMouseOver = () => {
    console.log("handleMouseOver");
    setIsHovering(true);
  };

  const handleMouseOut = () => {
    console.log("handleMouseOut");

    setIsHovering(false);
  };
  return (
    <SubMenuContainer onMouseOver={handleMouseOver} onMouseOut={handleMouseOut}>
      <LogoStyled>
        <span className="highlight">W</span>anna
        <span className="highlight">E</span>at
      </LogoStyled>
      <SubMenuWrapper>
        <SubMenuText
          onClick={() => {
            dispatch(setSelectedIndex(0));
            navigate("/restaurant");
          }}
        >
          매장 구조도 관리
        </SubMenuText>
        <SubMenuText
          onClick={() => {
            dispatch(setSelectedIndex(1));
            navigate("/restaurant");
          }}
        >
          메뉴 관리
        </SubMenuText>
        <SubMenuText
          onClick={() => {
            dispatch(setSelectedIndex(2));
            navigate("/restaurant");
          }}
        >
          매장 정보 수정
        </SubMenuText>
      </SubMenuWrapper>
      <EmptySubMenuWrapper>
        <SubMenuText>매장 구조도 관리</SubMenuText>
      </EmptySubMenuWrapper>

      <SubMenuWrapper>
        <SubMenuText onClick={() => navigate("/statistics")}>
          대시보드
        </SubMenuText>
        <SubMenuText onClick={() => navigate("/statistics/chart")}>
          종류별 통계
        </SubMenuText>
        <SubMenuText onClick={() => navigate("/statistics/calendar")}>
          날짜별 통계
        </SubMenuText>
      </SubMenuWrapper>
    </SubMenuContainer>
  );
};

export default SubMenu;
