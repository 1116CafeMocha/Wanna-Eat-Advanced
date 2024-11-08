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
  RestaurantImageWrapper,
  RestaurantImage,
} from "./RestaurantInfo";
import Dropdown from "../../../../components/common/Dropdown/Dropdown.tsx";
import Restaurant from "../.././../../assets/restaurant/4368708A9CC649CDB1EC5DD0C389804C.jpg";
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
    restaurantImages: [Restaurant],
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
  const [newRestaurantImages, setNewRestaurantImages] = useState<string[]>([]);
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

  const [openDropdowns, setOpenDropdowns] = useState<{
    [key: string]: boolean;
  }>({
    openTime: false,
    closeTime: false,
    breakStartTime: false,
    breakEndTime: false,
  });

  const [selectedTimes, setSelectedTimes] = useState({
    openTime: 0,
    closeTime: 0,
    breakStartTime: 0,
    breakEndTime: 0,
  });

  const handleDropdownToggle = (dropdownId: string) => {
    setOpenDropdowns((prev) => ({
      ...prev,
      [dropdownId]: !prev[dropdownId],
    }));
  };

  const handleTimeSelect = (dropdownId: string, selectedIndex: number) => {
    setSelectedTimes((prev) => ({
      ...prev,
      [dropdownId]: selectedIndex,
    }));
    setOpenDropdowns((prev) => ({
      ...prev,
      [dropdownId]: false,
    }));
  };

  const handleRestaurantDepositPerMember = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    setNewDepositPerMember(parseInt(e.target.value, 10));
  };

  const timeOptions = [...Array(48).keys()].map((i) => {
    const hour = Math.floor(i / 2);
    const minutes = i % 2 === 0 ? "00" : "30";
    return `${hour.toString().padStart(2, "0")}:${minutes}`;
  });

  const handleRestaurantNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNewRestaurantName(e.target.value);
  };

  const handleRestaurantDescriptionChange = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    setNewRestaurantDescription(e.target.value);
  };

  const handleEditButtonClick = () => {
    alert("매장 정보 수정을 완료했습니다.");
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
            <RestaurantImageWrapper>
              <RestaurantImage src={Restaurant} />
            </RestaurantImageWrapper>
          )}
        </RestaurantImageInputWrapper>
        <RestaurantImageInputWrapper>
          <RestaurantInputTitle>식당 이름</RestaurantInputTitle>
          <RestaurantNameInput
            onChange={handleRestaurantNameChange}
            value={newRestaurantName}
          />
          <RestaurantInputTitle>식당 소개</RestaurantInputTitle>
          <RestaurantNameInput
            onChange={handleRestaurantDescriptionChange}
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
              width="100px"
              height="30px"
              items={timeOptions}
              selectedId={selectedTimes.openTime}
              isShowOption={openDropdowns.openTime}
              onOpen={() =>
                setOpenDropdowns((prev) => ({ ...prev, openTime: true }))
              } // Dropdown 열기
              onClose={() =>
                setOpenDropdowns((prev) => ({ ...prev, openTime: false }))
              } // Dropdown 닫기
              onSelect={(index: number) => handleTimeSelect("openTime", index)}
            />
            ~
            <Dropdown
              width="100px"
              height="30px"
              items={timeOptions}
              selectedId={selectedTimes.closeTime}
              isShowOption={openDropdowns.closeTime}
              onOpen={() =>
                setOpenDropdowns((prev) => ({ ...prev, closeTime: true }))
              } // Dropdown 열기
              onClose={() =>
                setOpenDropdowns((prev) => ({ ...prev, closeTime: false }))
              } // Dropdown 닫기
              onSelect={(index: number) => handleTimeSelect("closeTime", index)}
            />
          </RestaurantInputWrapper>

          <RestaurantInputWrapper>
            <RestaurantDropdownInputTitle>
              브레이크 타임
            </RestaurantDropdownInputTitle>
            <Dropdown
              width="100px"
              height="30px"
              items={timeOptions}
              selectedId={selectedTimes.breakStartTime}
              isShowOption={openDropdowns.breakStartTime}
              onOpen={() =>
                setOpenDropdowns((prev) => ({ ...prev, breakStartTime: true }))
              } // Dropdown 열기
              onClose={() =>
                setOpenDropdowns((prev) => ({ ...prev, breakStartTime: false }))
              } // Dropdown 닫기
              onSelect={(index: number) =>
                handleTimeSelect("breakStartTime", index)
              }
            />
            ~
            <Dropdown
              width="100px"
              height="30px"
              items={timeOptions}
              selectedId={selectedTimes.breakEndTime}
              isShowOption={openDropdowns.breakEndTime}
              onOpen={() =>
                setOpenDropdowns((prev) => ({ ...prev, breakEndTime: true }))
              } // Dropdown 열기
              onClose={() =>
                setOpenDropdowns((prev) => ({ ...prev, breakEndTime: false }))
              } // Dropdown 닫기
              onSelect={(index: number) =>
                handleTimeSelect("breakEndTime", index)
              }
            />
          </RestaurantInputWrapper>
        </div>
        <div>
          <RestaurantInputWrapper>
            <RestaurantDropdownInputTitle>
              최대 이용 가능 시간
            </RestaurantDropdownInputTitle>
            <RestaurantNameInput type="number" width={60} height={30} />분
          </RestaurantInputWrapper>

          <RestaurantInputWrapper>
            <RestaurantDropdownInputTitle>
              최소 이용 가능 인원 (명)
            </RestaurantDropdownInputTitle>
            <RestaurantNameInput type="number" width={60} height={30} />명
          </RestaurantInputWrapper>
          <RestaurantInputWrapper>
            <RestaurantDropdownInputTitle>
              인당 보증금
            </RestaurantDropdownInputTitle>
            <RestaurantNameInput
              type="number"
              width={60}
              height={30}
              onChange={handleRestaurantDepositPerMember}
              value={newDepositPerMember}
            />
            원
          </RestaurantInputWrapper>
        </div>
      </RestaurantBottomInputContainer>
      <RestaurantInputContainer>
        <RestaurantEditButton onClick={() => handleEditButtonClick()}>
          수정하기
        </RestaurantEditButton>
      </RestaurantInputContainer>
    </RestaurantInfoContainer>
  );
};

export default RestaurantInfo;
