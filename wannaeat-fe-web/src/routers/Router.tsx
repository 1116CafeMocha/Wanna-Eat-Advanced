import { Routes, Route } from "react-router-dom";
import Main from "@/pages/Main/Main.tsx";
import AdminReservationDetail from "@/pages/AdminReservationDetail/AdminReservationDetail.tsx";
import DashBoard from "@/pages/DashBoard/DashBoard.tsx";
import Restaurant from "@/pages/Restaurant/Restaurant.tsx";
import AdminReservation from "@/pages/AdminReservation/AdminReservation.tsx";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/statistics" element={<DashBoard />} />
      {/* <Route path="/login" /> */}
      <Route path="/restaurant" element={<Restaurant />} />
      <Route path="/reservation" element={<AdminReservation />} />
      <Route path="/reservation-detail" element={<AdminReservationDetail />} />
    </Routes>
  );
};

export default Router;
