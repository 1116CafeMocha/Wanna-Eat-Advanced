import {
  SidebarStyled,
  SidebarFrameStyled,
  IconWrapperStyled,
  IconStyled,
  Tooltip,
} from "./Sidebar.ts";
import SidebarFrame from "@/assets/statistics/sidebar.svg";
import home_white from "@/assets/statistics/icon-home-white.svg";
// import home_primary from "@/assets/statistics/icon-home-primary.svg";
import chart_white from "@/assets/statistics/icon-chart-white.svg";
// import chart_primary from "@/assets/statistics/icon-chart-primary.svg";
import calendar_white from "@/assets/statistics/icon-calendar-white.svg";
// import calendar_primary from "@/assets/statistics/icon-calendar-primary.svg";

const Sidebar = () => {
  return (
    <SidebarStyled>
      <SidebarFrameStyled src={SidebarFrame} />
      <IconWrapperStyled>
        <IconStyled src={home_white} />
        <Tooltip className="tooltip">대시보드</Tooltip>
      </IconWrapperStyled>
      <IconWrapperStyled>
        <IconStyled src={chart_white} />
        <Tooltip className="tooltip">종류별 통계</Tooltip>
      </IconWrapperStyled>
      <IconWrapperStyled>
        <IconStyled src={calendar_white} />
        <Tooltip className="tooltip">날짜별 통계</Tooltip>
      </IconWrapperStyled>
    </SidebarStyled>
  );
};

export default Sidebar;
