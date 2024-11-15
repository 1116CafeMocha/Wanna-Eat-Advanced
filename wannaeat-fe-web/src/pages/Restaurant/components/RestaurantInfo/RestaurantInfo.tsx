import { ChangeEvent, useEffect, useRef, useState } from "react";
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
  RestaurantImg,
} from "./RestaurantInfo";
import Dropdown from "../../../../components/common/Dropdown/Dropdown.tsx";
import {
  getRestaurantInfo,
  updateRestaurantInfo,
} from "@/api/restaurant/restaurant.ts";
import { useAppSelector } from "@/stores/store.ts";
import {
  selectRestaurantId,
  updateRestaurantName,
} from "@/stores/userSlice.ts";
import PictureIcon from "@/assets/restaurant/picture-add.svg";
import { useDispatch } from "react-redux";
import { errorNotify, notify } from "@/utils/notify.ts";

const RestaurantInfo = () => {
  const restaurantId = useAppSelector(selectRestaurantId);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dispatch = useDispatch();
  const [restaurantBusinessNumber, setRestaurantBusinessNumber] = useState("");
  const [restaurantOpenTime, setRestaurantOpenTime] = useState("00:00");
  const [restaurantCloseTime, setRestaurantCloseTime] = useState("00:00");
  const [depositPerMember, setDepositPerMember] = useState(0);
  const [breakStartTime, setBreakStartTime] = useState("00:00");
  const [breakEndTime, setBreakEndTime] = useState("00:00");
  const [maxReservationTime, setMaxReservationTime] = useState("");
  const [minMemberCount, setMinMemberCount] = useState("");
  const [maxMemberCount, setMaxMemberCount] = useState("");
  const [restaurantDescription, setRestaurantDescription] = useState("");
  const [restaurantImageUrls, setRestaurantImageUrls] = useState<string[]>([]);
  const [restaurantImages, setRestaurantImages] = useState<File[]>([]);
  const [restaurantName, setRestaurantName] = useState("");
  const [restaurantOwnerName, setRestaurantOwnerName] = useState("");
  const [restaurantAddress, setRestaurantAddress] = useState("");
  const [restaurantPhone, setRestaurantPhone] = useState("");
  const [latitude, setLatitude] = useState(0);
  const [longitude, setLongitude] = useState(0);

  const [selectedTimes, setSelectedTimes] = useState({
    openTime: 0,
    closeTime: 0,
    breakStartTime: 0,
    breakEndTime: 0,
  });
  const [openDropdowns, setOpenDropdowns] = useState<{
    [key: string]: boolean;
  }>({
    openTime: false,
    closeTime: false,
    breakStartTime: false,
    breakEndTime: false,
  });

  useEffect(() => {
    const fetchRestaurantInfo = async () => {
      const result = await getRestaurantInfo(restaurantId);
      const restaurant = result.data.data;

      setRestaurantBusinessNumber(restaurant.restaurantBusinessNumber);
      setRestaurantOwnerName(restaurant.restaurantOwnerName);
      setRestaurantAddress(restaurant.restaurantAddress);
      setRestaurantPhone(restaurant.restaurantPhone);
      setLatitude(restaurant.latitude);
      setLongitude(restaurant.longitude);
      setRestaurantOpenTime(restaurant.restaurantOpenTime);
      setRestaurantCloseTime(restaurant.restaurantCloseTime);
      setDepositPerMember(restaurant.depositPerMember);
      setBreakStartTime(restaurant.breakStartTime);
      setBreakEndTime(restaurant.breakEndTime);
      setMaxReservationTime(restaurant.maxReservationTime);
      setMinMemberCount(restaurant.minMemberCount);
      setMaxMemberCount(restaurant.maxMemberCount);
      setRestaurantDescription(restaurant.restaurantDescription);
      setRestaurantImageUrls(
        restaurant.restaurantImageListResponseDto.restaurantImages
      );
      setRestaurantName(restaurant.restaurantName);
      setSelectedTimes({
        openTime: getTimeIndex(restaurant.restaurantOpenTime),
        closeTime: getTimeIndex(restaurant.restaurantCloseTime),
        breakStartTime: getTimeIndex(restaurant.breakStartTime),
        breakEndTime: getTimeIndex(restaurant.breakEndTime),
      });
    };
    fetchRestaurantInfo();
  }, []);
  const getTimeIndex = (time: string) => {
    return timeOptions.findIndex((option) => option === time);
  };

  const handleEditButtonClick = async () => {
    const formData = new FormData();
    const restaurantEditRequestDto = {
      restaurantId: restaurantId.toString(),
      restaurantBusinessNumber,
      restaurantOwnerName,
      restaurantAddress,
      restaurantPhone,
      restaurantName,
      restaurantCategoryId: 1,
      latitude: latitude.toString(),
      longitude: longitude.toString(),
      restaurantOpenTime,
      restaurantCloseTime,
      depositPerMember: depositPerMember.toString(),
      breakStartTime,
      breakEndTime,
      maxReservationTime,
      minMemberCount,
      maxMemberCount,
      restaurantDescription,
    };

    formData.append(
      "restaurantEditRequestDto",
      new Blob([JSON.stringify(restaurantEditRequestDto)], {
        type: "application/json",
      })
    );

    // 각 파일을 개별적으로 FormData에 추가
    restaurantImages.forEach((image) => {
      formData.append("restaurantImages", image);
    });

    try {
      const result = await updateRestaurantInfo(restaurantId, formData);
      console.log(result);
      notify("매장 정보 수정을 완료했습니다.");
      dispatch(updateRestaurantName(restaurantName));
    } catch (error) {
      console.error("Error updating restaurant info:", error);
      errorNotify("매장 정보 수정 중 오류가 발생했습니다.");
    }
  };

  const handleRestaurantDepositPerMember = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    setDepositPerMember(parseInt(e.target.value, 10));
  };

  const handlePictureAddButton = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    if (restaurantImages.length >= 10) {
      errorNotify("최대 10개까지 추가 가능합니다.");
      return;
    }
    const files = e.target.files;
    if (files) {
      const newImages = Array.from(files).slice(
        0,
        10 - restaurantImages.length
      );
      setRestaurantImages((prevImages) => [...prevImages, ...newImages]);

      // Update preview URLs
      const newImageUrls = newImages.map((file) => URL.createObjectURL(file));
      setRestaurantImageUrls(newImageUrls);
    }
  };

  const handleDeleteImage = (index: number) => {
    setRestaurantImages((prevImages) => {
      const updatedImages = [...prevImages];
      updatedImages.splice(index, 1);
      return updatedImages;
    });

    setRestaurantImageUrls((prevUrls) => {
      const updatedUrls = [...prevUrls];
      updatedUrls.splice(index, 1);
      return updatedUrls;
    });
  };

  const handleTimeSelect = (dropdownId: string, selectedIndex: number) => {
    console.log(
      "dropdownId",
      dropdownId,
      "selectedIndex",
      selectedIndex,
      "timeOptions[selectedIndex]",
      timeOptions[selectedIndex]
    );
    if (dropdownId === "openTime") {
      setRestaurantOpenTime(timeOptions[selectedIndex]);
    } else if (dropdownId === "closeTime") {
      setRestaurantCloseTime(timeOptions[selectedIndex]);
    } else if (dropdownId === "breakStartTime") {
      setBreakStartTime(timeOptions[selectedIndex]);
    } else if (dropdownId === "breakEndTime") {
      setBreakEndTime(timeOptions[selectedIndex]);
    }
    setSelectedTimes((prev) => ({
      ...prev,
      [dropdownId]: selectedIndex,
    }));
    setOpenDropdowns((prev) => ({
      ...prev,
      [dropdownId]: false,
    }));
  };

  const handleMaxReservationTime = (e: ChangeEvent<HTMLInputElement>) => {
    setMaxReservationTime(e.target.value);
  };

  const handleMinMemberCount = (e: ChangeEvent<HTMLInputElement>) => {
    setMinMemberCount(e.target.value);
  };

  const handleRestaurantNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setRestaurantName(e.target.value);
  };
  const handleRestaurantDescriptionChange = (
    e: ChangeEvent<HTMLInputElement>
  ) => {
    setRestaurantDescription(e.target.value);
  };
  const timeOptions = [...Array(48).keys()].map((i) => {
    const hour = Math.floor(i / 2);
    const minutes = i % 2 === 0 ? "00" : "30";
    return `${hour.toString().padStart(2, "0")}:${minutes}`;
  });
  return (
    <RestaurantInfoContainer>
      <RestaurantInfoTitle>매장 정보 수정</RestaurantInfoTitle>
      <RestaurantTopInputContainer>
        <RestaurantImageInputWrapper>
          <RestaurantInputTitle>매장 사진</RestaurantInputTitle>
          <RestaurantImageWrapper>
            {restaurantImageUrls.map((img, index) => (
              <div key={index} style={{ position: "relative" }}>
                <RestaurantImage
                  src={img}
                  alt={`Restaurant Image ${index + 1}`}
                />
              </div>
            ))}
            {restaurantImages.length < 10 && (
              <RestaurantImg
                onClick={handlePictureAddButton}
                src={PictureIcon}
              />
            )}
          </RestaurantImageWrapper>
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleImageUpload}
            multiple
          />
        </RestaurantImageInputWrapper>
        <RestaurantImageInputWrapper>
          <RestaurantInputTitle>식당 이름</RestaurantInputTitle>
          <RestaurantNameInput
            onChange={handleRestaurantNameChange}
            value={restaurantName}
          />
          <RestaurantInputTitle>식당 소개</RestaurantInputTitle>
          <RestaurantNameInput
            onChange={handleRestaurantDescriptionChange}
            value={restaurantDescription}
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
            <RestaurantNameInput
              type="number"
              width={60}
              height={"40px"}
              onChange={handleMaxReservationTime}
              value={maxReservationTime}
            />
            분
          </RestaurantInputWrapper>

          <RestaurantInputWrapper>
            <RestaurantDropdownInputTitle>
              최소 이용 가능 인원 (명)
            </RestaurantDropdownInputTitle>
            <RestaurantNameInput
              type="number"
              width={60}
              height={"40px"}
              onChange={handleMinMemberCount}
              value={minMemberCount}
            />
            명
          </RestaurantInputWrapper>
          <RestaurantInputWrapper>
            <RestaurantDropdownInputTitle>
              인당 보증금
            </RestaurantDropdownInputTitle>
            <RestaurantNameInput
              type="number"
              width={60}
              height={"40px"}
              onChange={handleRestaurantDepositPerMember}
              value={depositPerMember}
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
