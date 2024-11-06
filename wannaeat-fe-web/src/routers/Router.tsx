import { Routes, Route } from "react-router-dom";
import Main from "@/pages/Main/Main.tsx";
import AdminReservationDetail from "@/pages/AdminReservationDetail/AdminReservationDetail.tsx";
import DashBoard from "@/pages/DashBoard/DashBoard.tsx";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/statistics" element={<DashBoard />} />
      {/* <Route path="/login" /> */}
      <Route
        path="/reservation/reservation-detail"
        element={<AdminReservationDetail />}
      />
    </Routes>
  );
};

export default Router;
