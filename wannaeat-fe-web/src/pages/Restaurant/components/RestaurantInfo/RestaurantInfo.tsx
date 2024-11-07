import { useEffect, useState } from "react";
import {
  RestaurantInfoContainer,
  RestaurantInfoTitle,
  RestaurantInputWrapper,
  RestaurantInputTitle,
  RestaurantInputContainer,
} from "./RestaurantInfo";
import Dropdown from "../../../../components/common/Dropdown/Dropdown.jsx";

const RestaurantInfo = () => {
  const RestaurnatInfos = {
    restaurantBusinessNumber: "3453454",
    restaurantOwnerName: "싸은우",
    restaurantAddress: "대전광역시 유성구 동서대로 98-39",
    restaurantPhone: "042-123-4567",
    restaurantName: "싸은우 식당",
    restaurantCategoryId: 1,
    latitude: 3.3,
    longitude: 3.3,
    restaurantOpenTime: "10:00",
    restaurantCloseTime: "20:00",
    depositPerMember: 10000,
    breakStartTime: "15:00",
    breakEndTime: "17:30",
    maxReservationTime: 90,
    minMemberCount: 2,
    maxMemberCount: 66,
    restaurantDescription: "안녕하세요! 은우네 파스타입니다.",
    restaurantImages: [],
  };

  const [openDropdown, setOpenDropdown] = useState(null);
  const [selectedTimes, setSelectedTimes] = useState({
    openTime: 0,
    closeTime: 0,
    breakStartTime: 0,
    breakEndTime: 0,
  });

  const handleDropdownToggle = (dropdownId) => {
    setOpenDropdown((prev) => (prev === dropdownId ? null : dropdownId));
  };

  const handleTimeSelect = (dropdownId, selectedIndex) => {
    setSelectedTimes((prev) => ({
      ...prev,
      [dropdownId]: selectedIndex,
    }));
  };

  const timeOptions = [...Array(24).keys()].map((i) => `${i}:00`);

  return (
    <RestaurantInfoContainer>
      <RestaurantInfoTitle>매장 정보 수정</RestaurantInfoTitle>

      <RestaurantInputContainer>
        <RestaurantInputWrapper>
          <div>
            <RestaurantInputTitle>영업 시작 시간</RestaurantInputTitle>
            <Dropdown
              width={"100px"}
              height={"30px"}
              items={timeOptions}
              selectedId={selectedTimes.openTime}
              isShowOption={openDropdown === "openTime"}
              onToggle={() => handleDropdownToggle("openTime")}
              onSelect={(index) => handleTimeSelect("openTime", index)}
            />
          </div>
          <div>
            <RestaurantInputTitle>영업 종료 시간</RestaurantInputTitle>
            <Dropdown
              width={"100px"}
              height={"30px"}
              items={timeOptions}
              selectedId={selectedTimes.closeTime}
              isShowOption={openDropdown === "closeTime"}
              onToggle={() => handleDropdownToggle("closeTime")}
              onSelect={(index) => handleTimeSelect("closeTime", index)}
            />
          </div>
        </RestaurantInputWrapper>

        <RestaurantInputWrapper>
          <div>
            <RestaurantInputTitle>브레이크 시작 시간</RestaurantInputTitle>
            <Dropdown
              width={"100px"}
              height={"30px"}
              items={timeOptions}
              selectedId={selectedTimes.breakStartTime}
              isShowOption={openDropdown === "breakStartTime"}
              onToggle={() => handleDropdownToggle("breakStartTime")}
              onSelect={(index) => handleTimeSelect("breakStartTime", index)}
            />
          </div>
          <div>
            <RestaurantInputTitle>브레이크 종료 시간</RestaurantInputTitle>
            <Dropdown
              width={"100px"}
              height={"30px"}
              items={timeOptions}
              selectedId={selectedTimes.breakEndTime}
              isShowOption={openDropdown === "breakEndTime"}
              onToggle={() => handleDropdownToggle("breakEndTime")}
              onSelect={(index) => handleTimeSelect("breakEndTime", index)}
            />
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

        {/* Other input elements here */}
      </RestaurantInputContainer>
    </RestaurantInfoContainer>
  );
};

export default RestaurantInfo;
