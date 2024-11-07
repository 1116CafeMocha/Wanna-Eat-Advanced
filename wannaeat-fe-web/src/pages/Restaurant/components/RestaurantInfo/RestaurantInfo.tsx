import {
  RestaurantInfoContainer,
  RestaurantInfoTitle,
  RestaurantInputWrapper,
  RestaurantInputTitle,
  RestaurantInputContainer,
} from "./RestaurantInfo";
const RestaurantInfo = () => {
  return (
    <RestaurantInfoContainer>
      <RestaurantInfoTitle>매장 정보 수정</RestaurantInfoTitle>
      <RestaurantInputContainer>
        <RestaurantInputWrapper>
          <div>
            <RestaurantInputTitle>영업시간</RestaurantInputTitle>
            <input />
          </div>
          <div>
            <RestaurantInputTitle>브레이크 타임</RestaurantInputTitle>
            <input />
          </div>
        </RestaurantInputWrapper>
        <RestaurantInputWrapper>
          <div>
            <RestaurantInputTitle>최대 이용 가능 시간</RestaurantInputTitle>
            <input />
          </div>
          <div>
            <RestaurantInputTitle>
              최소 이용 가능 인원 (명)
            </RestaurantInputTitle>
            <input />
          </div>
        </RestaurantInputWrapper>
        <div>
          <RestaurantInputTitle>인당 보증금</RestaurantInputTitle>
          <input />원
        </div>
        <div>
          <RestaurantInputTitle>식당 소개</RestaurantInputTitle>
          <input />
        </div>
        <div>
          <RestaurantInputTitle>매장 사진</RestaurantInputTitle>
          <input />
        </div>
        <button>수정하기</button>
      </RestaurantInputContainer>
    </RestaurantInfoContainer>
  );
};

export default RestaurantInfo;
