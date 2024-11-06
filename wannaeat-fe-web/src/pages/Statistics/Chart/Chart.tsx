import { ChartStyled } from "./Chart.ts";
import Sidebar from "@/components/statistics/Sidebar.tsx";
const Chart = () => {
  return (
    <ChartStyled>
      <Sidebar />
      통계 메인 페이지입니다.
    </ChartStyled>
  );
};

export default Chart;
