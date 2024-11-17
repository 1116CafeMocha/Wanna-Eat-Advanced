import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "@/components/common/protectedroute/ProtectedRoute.tsx";
import Main from "@/pages/Main/Main.tsx";
import Login from "@/pages/Login/Login.tsx";
import DashBoard from "@/pages/Statistics/DashBoard/DashBoard.tsx";
import Chart from "@/pages/Statistics/Chart/Chart.tsx";
import Calendar from "@/pages/Statistics/Calendar/Calendar.tsx";
import AdminReservationDetail from "@/pages/AdminReservationDetail/AdminReservationDetail.tsx";
import Restaurant from "@/pages/Restaurant/Restaurant.tsx";
import AdminReservation from "@/pages/AdminReservation/AdminReservation.tsx";
import Join from "@/pages/Join/Join.tsx";
import RestaurantRegist from "@/pages/RestaurantRegist/RestaurantRegist.tsx";
import MyPage from "@/pages/MyPage/MyPage.tsx";
import CreateQR from "@/pages/CreateQR/CreateQR.tsx";
import QRDisplay from "@/pages/QRDisplay/QRDisplay.tsx";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/statistics"
        element={
          <ProtectedRoute element={<DashBoard />} redirectPath="/login" />
        }
      />
      <Route
        path="/statistics/chart"
        element={<ProtectedRoute element={<Chart />} redirectPath="/login" />}
      />
      <Route
        path="/statistics/calendar"
        element={
          <ProtectedRoute element={<Calendar />} redirectPath="/login" />
        }
      />
      <Route
        path="/restaurant"
        element={
          <ProtectedRoute element={<Restaurant />} redirectPath="/login" />
        }
      />
      <Route path="/reservation" element={<AdminReservation />} />
      <Route
        path="/reservation/detail/:id"
        element={<AdminReservationDetail />}
      />
      <Route path="/sign-up" element={<Join />} />
      <Route path="/restaurant-regist" element={<RestaurantRegist />} />
      <Route path="my-page" element={<MyPage />} />
      <Route path="/create-qr" element={<CreateQR />} />
      <Route path="/qr-display" element={<QRDisplay />} />
    </Routes>
  );
};

export default Router;
