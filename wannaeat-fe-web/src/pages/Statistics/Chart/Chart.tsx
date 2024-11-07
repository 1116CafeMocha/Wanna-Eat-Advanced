import { ChartStyled, ChartContainerStyled } from "./Chart.ts";
import Sidebar from "../Components/Sidebar/Sidebar.tsx";
const Chart = () => {
  return (
    <>
      <Sidebar />
      <ChartStyled>
        <ChartContainerStyled>통계 메인 페이지입니다.</ChartContainerStyled>
      </ChartStyled>
    </>
  );
};

export default Chart;
