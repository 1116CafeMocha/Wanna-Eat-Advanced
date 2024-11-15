import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectLogin } from "@/stores/loginSlice.ts";

interface ProtectedRouteProps {
  element: JSX.Element;
  redirectPath?: string;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  element,
  redirectPath = "/",
}) => {
  const isLogin = useSelector(selectLogin);
  if (!isLogin) {
    alert("로그인이 필요한 서비스입니다.");
    return <Navigate to={redirectPath} replace />;
  }
  return element;
};

export default ProtectedRoute;
