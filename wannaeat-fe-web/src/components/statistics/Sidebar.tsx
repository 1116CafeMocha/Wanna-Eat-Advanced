import { useLocation, useNavigate } from "react-router-dom";
import {
  SidebarStyled,
  SidebarFrameStyled,
  IconWrapperStyled,
  IconStyled,
  TooltipStyled,
} from "./Sidebar.ts";
import SidebarFrame from "@/assets/statistics/sidebar.svg";
import home_white from "@/assets/statistics/icon-home-white.svg";
import home_primary from "@/assets/statistics/icon-home-primary.svg";
import chart_white from "@/assets/statistics/icon-chart-white.svg";
import chart_primary from "@/assets/statistics/icon-chart-primary.svg";
import calendar_white from "@/assets/statistics/icon-calendar-white.svg";
import calendar_primary from "@/assets/statistics/icon-calendar-primary.svg";

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const lastPath = location.pathname.split("/").pop();

  const getSelectedMenu = () => {
    if (lastPath === "statistics") return "home";
    if (lastPath === "chart") return "chart";
    if (lastPath === "calendar") return "calendar";
    return null;
  };

  const selectedMenu = getSelectedMenu();

  return (
    <SidebarStyled>
      <SidebarFrameStyled src={SidebarFrame} />

      <IconWrapperStyled
        selected={selectedMenu === "home"}
        onClick={() => navigate("/statistics")}
      >
        <IconStyled src={selectedMenu === "home" ? home_primary : home_white} />
        <TooltipStyled className="tooltip">대시보드</TooltipStyled>
      </IconWrapperStyled>

      <IconWrapperStyled
        selected={selectedMenu === "chart"}
        onClick={() => navigate("/statistics/chart")}
      >
        <IconStyled
          src={selectedMenu === "chart" ? chart_primary : chart_white}
        />
        <TooltipStyled className="tooltip">종류별 통계</TooltipStyled>
      </IconWrapperStyled>

      <IconWrapperStyled
        selected={selectedMenu === "calendar"}
        onClick={() => navigate("/statistics/calendar")}
      >
        <IconStyled
          src={selectedMenu === "calendar" ? calendar_primary : calendar_white}
        />
        <TooltipStyled className="tooltip">날짜별 통계</TooltipStyled>
      </IconWrapperStyled>
    </SidebarStyled>
  );
};

export default Sidebar;
