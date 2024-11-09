import {
  MainContainer,
  MainTitle,
  MainTitleBanner,
  MainSubTitle,
  StyledButton,
} from "@/pages/Main/components/Main3/Main3";
import { useNavigate } from "react-router-dom";
const Main3 = () => {
  const navigate = useNavigate();

  const handleButtonClick = () => {
    navigate("/statistics");
  };

  return (
    <MainContainer>
      <MainTitleBanner>
        <MainTitle>
          통계데이터<span className="highlight">가 말해주는</span>
        </MainTitle>
        <MainTitle>매장 운영 꿀팁!</MainTitle>
        <MainSubTitle>
          사장님의 운영을 더 쉽고 효율적으로 도와드립니다.
        </MainSubTitle>
        <StyledButton onClick={handleButtonClick}>
          통계데이터 보러가기
        </StyledButton>
      </MainTitleBanner>
    </MainContainer>
  );
};

export default Main3;
