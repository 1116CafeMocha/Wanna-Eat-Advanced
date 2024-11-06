import { Routes, Route } from "react-router-dom";
import Main from "../pages/Main/Main.tsx";
import DashBoard from "@/pages/DashBoard/DashBoard.tsx";
import Restaurant from "@/pages/Restaurant/Restaurant.tsx";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/statistics" element={<DashBoard />} />
      <Route path="/login" />
      <Route path="/restaurant" element={<Restaurant />} />
    </Routes>
  );
};

export default Router;
