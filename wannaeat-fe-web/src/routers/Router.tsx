import { Routes, Route } from "react-router-dom";
import Main from "../pages/Main/Main.tsx";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      {/* <Route path="/login" /> */}
    </Routes>
  );
};

export default Router;
