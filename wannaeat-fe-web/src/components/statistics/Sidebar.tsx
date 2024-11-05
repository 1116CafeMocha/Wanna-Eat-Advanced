import { SidebarStyled, SidebarFrameStyled } from "./Sidebar.ts";
import SidebarFrame from "@/assets/statistics/sidebar.svg";

const Sidebar = () => {
  return (
    <SidebarStyled>
      <SidebarFrameStyled src={SidebarFrame} />
    </SidebarStyled>
  );
};

export default Sidebar;
