import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectLogin } from "@/stores/loginSlice.ts";
import { notify } from "@/utils/notify";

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
    notify("로그인이 필요한 서비스입니다.");
    return <Navigate to={redirectPath} replace />;
  }
  return element;
};

export default ProtectedRoute;
