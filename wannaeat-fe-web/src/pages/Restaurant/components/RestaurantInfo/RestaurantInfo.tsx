import { ChangeEvent, useEffect, useState } from "react";
import {
  RestaurantInfoContainer,
  RestaurantInfoTitle,
  RestaurantInputWrapper,
  RestaurantInputTitle,
  RestaurantInputContainer,
  RestaurantTopInputContainer,
  RestaurantImageInputWrapper,
  RestaurantNameInput,
  RestaurantBottomInputContainer,
  RestaurantEditButton,
  RestaurantDropdownInputTitle,
} from "./RestaurantInfo";
import Dropdown from "../../../../components/common/Dropdown/Dropdown.jsx";

const RestaurantInfo = () => {
  const RestaurantInfos = {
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
  const [newRestaurantOpenTime, setNewRestaurantOpenTime] = useState("");
  const [newRestaurantCloseTime, setNewRestaurantCloseTime] = useState("");
  const [newDepositPerMember, setNewDepositPerMember] = useState(0);
  const [newBreakStartTime, setNewBreakStartTime] = useState("");
  const [newBreakEndTime, setNewBreakEndTime] = useState("");
  const [newMaxReservationTime, setNewMaxReservationTime] = useState(0);
  const [newMinMemberCount, setNewMinMeberCount] = useState(0);
  const [newMaxMemberCount, setNewMaxMeberCount] = useState(0);
  const [newRestaurantDescription, setNewRestaurantDescription] = useState("");
  const [newRestaurantImages, setNewRestaurantImages] = useState([]);
  const [newRestaurantName, setNewRestaurantName] = useState("");
  useEffect(() => {
    setNewRestaurantOpenTime(RestaurantInfos.restaurantOpenTime);
    setNewRestaurantCloseTime(RestaurantInfos.restaurantCloseTime);
    setNewDepositPerMember(RestaurantInfos.depositPerMember);
    setNewBreakStartTime(RestaurantInfos.breakStartTime);
    setNewBreakEndTime(RestaurantInfos.breakEndTime);
    setNewMaxReservationTime(RestaurantInfos.maxReservationTime);
    setNewMinMeberCount(RestaurantInfos.minMemberCount);
    setNewMaxMeberCount(RestaurantInfos.maxMemberCount);
    setNewRestaurantDescription(RestaurantInfos.restaurantDescription);
    setNewRestaurantImages(RestaurantInfos.restaurantImages);
    setNewRestaurantName(RestaurantInfos.restaurantName);
  }, []);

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

  const handleRestaurantDepositPerMember = (e: ChangeEvent) => {
    setNewDepositPerMember((e.target as HTMLInputElement).value);
  };

  const timeOptions = [...Array(24).keys()].map((i) => `${i}:00`);

  const handleRestaurantNameChange = (e: ChangeEvent) => {
    setNewRestaurantName((e.target as HTMLInputElement).value);
  };
  const handleRestaurantDescriptionChange = (e: ChangeEvent) => {
    setNewRestaurantDescription((e.target as HTMLInputElement).value);
  };
  return (
    <RestaurantInfoContainer>
      <RestaurantInfoTitle>매장 정보 수정</RestaurantInfoTitle>
      <RestaurantTopInputContainer>
        <RestaurantImageInputWrapper>
          <RestaurantInputTitle>매장 사진</RestaurantInputTitle>
          {newRestaurantImages.length === 0 ? (
            <div>이미지 등록하기</div>
          ) : (
            <div>이미지들 보여준다</div>
          )}
        </RestaurantImageInputWrapper>
        <RestaurantImageInputWrapper>
          <RestaurantInputTitle>식당 이름</RestaurantInputTitle>
          <RestaurantNameInput
            onChange={(e) => handleRestaurantNameChange(e)}
            value={newRestaurantName}
          />
          <RestaurantInputTitle>식당 소개</RestaurantInputTitle>
          <RestaurantNameInput
            onChange={(e) => handleRestaurantDescriptionChange(e)}
            value={newRestaurantDescription}
          />
        </RestaurantImageInputWrapper>
      </RestaurantTopInputContainer>
      <RestaurantBottomInputContainer>
        <div>
          <RestaurantInputWrapper>
            <RestaurantDropdownInputTitle>
              영업 시간
            </RestaurantDropdownInputTitle>
            <Dropdown
              width={"100px"}
              height={"30px"}
              items={timeOptions}
              selectedId={selectedTimes.openTime}
              isShowOption={openDropdown === "openTime"}
              onToggle={() => handleDropdownToggle("openTime")}
              onSelect={(index) => handleTimeSelect("openTime", index)}
            />
            ~
            <Dropdown
              width={"100px"}
              height={"30px"}
              items={timeOptions}
              selectedId={selectedTimes.openTime}
              isShowOption={openDropdown === "openTime"}
              onToggle={() => handleDropdownToggle("openTime")}
              onSelect={(index) => handleTimeSelect("openTime", index)}
            />
          </RestaurantInputWrapper>

          <RestaurantInputWrapper>
            <RestaurantDropdownInputTitle>
              브레이크 타임
            </RestaurantDropdownInputTitle>
            <Dropdown
              width={"100px"}
              height={"30px"}
              items={timeOptions}
              selectedId={selectedTimes.openTime}
              isShowOption={openDropdown === "openTime"}
              onToggle={() => handleDropdownToggle("openTime")}
              onSelect={(index) => handleTimeSelect("openTime", index)}
            />
            ~
            <Dropdown
              width={"100px"}
              height={"30px"}
              items={timeOptions}
              selectedId={selectedTimes.openTime}
              isShowOption={openDropdown === "openTime"}
              onToggle={() => handleDropdownToggle("openTime")}
              onSelect={(index) => handleTimeSelect("openTime", index)}
            />
          </RestaurantInputWrapper>
        </div>
        <div>
          <RestaurantInputWrapper>
            <RestaurantDropdownInputTitle>
              최대 이용 가능 시간
            </RestaurantDropdownInputTitle>
            <RestaurantNameInput type="number" width={"60%"} height={"30px"} />
            분
          </RestaurantInputWrapper>

          <RestaurantInputWrapper>
            <RestaurantDropdownInputTitle>
              최소 이용 가능 인원 (명)
            </RestaurantDropdownInputTitle>
            <RestaurantNameInput type="number" width={"60%"} height={"30px"} />
            명
          </RestaurantInputWrapper>
          <RestaurantInputWrapper>
            <RestaurantDropdownInputTitle>
              인당 보증금
            </RestaurantDropdownInputTitle>
            <RestaurantNameInput
              type="number"
              width={"60%"}
              height={"30px"}
              onChange={(e) => handleRestaurantDepositPerMember(e)}
              value={newDepositPerMember}
            />
            원
          </RestaurantInputWrapper>
        </div>
      </RestaurantBottomInputContainer>
      <RestaurantInputContainer>
        <RestaurantEditButton>수정하기</RestaurantEditButton>
      </RestaurantInputContainer>
    </RestaurantInfoContainer>
  );
};

export default RestaurantInfo;
