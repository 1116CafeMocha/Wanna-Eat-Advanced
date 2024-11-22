import { LoginButtonStyled } from "./GuestLoginBanner";
import { useNavigate } from "react-router-dom";
const GuestLoginBanner = () => {
  const nav = useNavigate();

  const handleLoginButtonClick = () => {
    nav("/login");
  };

  return (
    <LoginButtonStyled onClick={handleLoginButtonClick}>
      로그인
    </LoginButtonStyled>
  );
};

export default GuestLoginBanner;
