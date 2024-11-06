import { Routes, Route } from "react-router-dom";
import Main from "@/pages/Main/Main.tsx";
import AdminReservationDetail from "@/pages/AdminReservationDetail/AdminReservationDetail.tsx";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      {/* <Route path="/login" /> */}
      <Route
        path="/reservation/reservation-detail"
        element={<AdminReservationDetail />}
      />
    </Routes>
  );
};

export default Router;
