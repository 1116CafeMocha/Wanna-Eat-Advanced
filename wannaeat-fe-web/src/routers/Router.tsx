import { Routes, Route } from "react-router-dom";
import Main from "../pages/Main/Main.tsx";
import DashBoard from "@/pages/Statistics/DashBoard/DashBoard.tsx";
import Chart from "@/pages/Statistics/Chart/Chart.tsx";
import Calendar from "@/pages/Statistics/Calendar/Calendar.tsx";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/statistics" element={<DashBoard />} />
      <Route path="/statistics/chart" element={<Chart />} />
      <Route path="/statistics/calendar" element={<Calendar />} />
      {/* <Route path="/login" /> */}
    </Routes>
  );
};

export default Router;
