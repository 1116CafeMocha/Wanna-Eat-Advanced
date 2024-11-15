import { useEffect, useState } from "react";
import {
  RestaurantRegistPageContainer,
  RestaurantRegistLeftContainer,
  JoinTitle,
  JoinDescription,
  RestaurantRegistRightContainer,
  InputLabel,
  InputField,
  InputContainer,
  ConfirmButton,
  InputCategorySelect,
  InputCategoryOption,
} from "./RestaurantRegist";
import {
  getRestaurantCategories,
  registRestaurantInfo,
} from "@/api/restaurant/restaurant";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { updateRestaurantName } from "@/stores/userSlice";
import MapModal from "@/pages/RestaurantRegist/components/MapModal.tsx";
import { notify } from "@/utils/notify";

interface BusinessTypeOption {
  restaurantCategoryId: number;
  restaurantCategoryImage: string;
  restaurantCategoryName: string;
}

const RestaurantRegist = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [ownerName, setOwnerName] = useState("");
  const [businessNumber, setBusinessNumber] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");
  const [lat, setLat] = useState(37.5665);
  const [lng, setLng] = useState(126.978);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [storeName, setStoreName] = useState("");
  const [businessType, setBusinessType] = useState("");
  const [step, setStep] = useState(0);
  const [businessTypeOptions, setBusinessTypeOptions] = useState<
    BusinessTypeOption[]
  >([]);
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);

  const handleContinueButtonClick = () => {
    setStep((prevStep) => prevStep + 1);
  };

  const handleMapModalConfirm = (lat: number, lng: number, address: string) => {
    setBusinessAddress(address);
    setLat(lat);
    setLng(lng);
    setIsMapModalOpen(false);
  };

  const handleRegistButtonClick = async () => {
    const result = await registRestaurantInfo(
      businessNumber,
      ownerName,
      businessAddress,
      phoneNumber,
      storeName,
      businessTypeOptions.filter(
        (option) => option.restaurantCategoryName === businessType
      )[0].restaurantCategoryId,
      lat,
      lng
    );
    console.log(result);
    if (result.status === 201) {
      notify("매장 등록 성공!");
      dispatch(updateRestaurantName(storeName));
      localStorage.setItem("restaurantId", result.data.data);
      navigate("/");
    }
  };
  useEffect(() => {
    const fetchRestaurantCategories = async () => {
      const result = await getRestaurantCategories();
      setBusinessTypeOptions(result.data.data.restaurantCategories);
    };
    fetchRestaurantCategories();
  }, []);

  return (
    <RestaurantRegistPageContainer>
      <RestaurantRegistLeftContainer>
        <JoinTitle>매장 정보를</JoinTitle>
        <JoinTitle>입력해주세요.</JoinTitle>
        <JoinDescription>사장님의 정보를 입력해주세요!</JoinDescription>
      </RestaurantRegistLeftContainer>
      <RestaurantRegistRightContainer>
        {step >= 0 && (
          <InputContainer focus={false} isEmpty={ownerName === ""}>
            <InputLabel>대표자</InputLabel>
            <InputField
              type="text"
              value={ownerName}
              onChange={(e) => setOwnerName(e.target.value)}
              placeholder="대표자 이름"
            />
          </InputContainer>
        )}
        {step >= 1 && (
          <InputContainer focus={false} isEmpty={businessNumber === ""}>
            <InputLabel>사업자 번호</InputLabel>
            <InputField
              type="text"
              value={businessNumber}
              onChange={(e) => setBusinessNumber(e.target.value)}
              placeholder="사업자 번호"
            />
          </InputContainer>
        )}
        {step >= 2 && (
          <InputContainer focus={false} isEmpty={businessAddress === ""}>
            <InputLabel>사업장 주소</InputLabel>
            <InputField
              type="text"
              value={businessAddress}
              readOnly
              onClick={() => setIsMapModalOpen(true)}
              placeholder="사업장 주소"
            />
          </InputContainer>
        )}
        {isMapModalOpen && (
          <MapModal
            isOpen={isMapModalOpen}
            onClose={() => setIsMapModalOpen(false)}
            onConfirm={handleMapModalConfirm}
          />
        )}
        {step >= 3 && (
          <InputContainer focus={false} isEmpty={phoneNumber === ""}>
            <InputLabel>전화번호</InputLabel>
            <InputField
              type="text"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="전화번호"
            />
          </InputContainer>
        )}
        {step >= 4 && (
          <InputContainer focus={false} isEmpty={storeName === ""}>
            <InputLabel>매장명</InputLabel>
            <InputField
              type="text"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              placeholder="매장명"
            />
          </InputContainer>
        )}
        {step >= 5 && (
          <InputContainer focus={false} isEmpty={businessType === ""}>
            <InputLabel>업종</InputLabel>
            <InputCategorySelect
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
            >
              <InputCategoryOption value="">
                업종을 선택해주세요
              </InputCategoryOption>
              {businessTypeOptions.map((type, index) => (
                <InputCategoryOption
                  key={index}
                  value={type.restaurantCategoryName}
                >
                  {type.restaurantCategoryName}
                </InputCategoryOption>
              ))}
            </InputCategorySelect>
          </InputContainer>
        )}

        {step < 5 && (
          <ConfirmButton
            onClick={handleContinueButtonClick}
            isEnabled={step < 5}
          >
            계속하기
          </ConfirmButton>
        )}

        {step >= 5 && (
          <ConfirmButton
            onClick={handleRegistButtonClick}
            disabled={
              (step === 0 && ownerName === "") ||
              (step === 1 && businessAddress === "") ||
              (step === 2 && phoneNumber === "") ||
              (step === 3 && storeName === "")
            }
            isEnabled={true}
          >
            사업자 등록
          </ConfirmButton>
        )}
      </RestaurantRegistRightContainer>
    </RestaurantRegistPageContainer>
  );
};

export default RestaurantRegist;
