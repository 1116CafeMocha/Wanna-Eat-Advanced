import { Routes, Route } from "react-router-dom";
import Main from "@/pages/Main/Main.tsx";
import AdminReservationDetail from "@/pages/AdminReservationDetail/AdminReservationDetail.tsx";
import DashBoard from "@/pages/DashBoard/DashBoard.tsx";
import Restaurant from "@/pages/Restaurant/Restaurant.tsx";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/statistics" element={<DashBoard />} />
<<<<<<< HEAD
      {/* <Route path="/login" /> */}
      <Route
        path="/reservation/reservation-detail"
        element={<AdminReservationDetail />}
      />
=======
      <Route path="/login" />
      <Route path="/restaurant" element={<Restaurant />} />
>>>>>>> 8d1eb4dd00d3c34cfd4a70d92b2231d2cb1d7c8d
    </Routes>
  );
};

export default Router;
