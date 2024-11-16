import { useState, useEffect } from "react";
import { RootState } from "@/stores/store.ts";
import { useSelector } from "react-redux";
import {
  RestaurantSeatContainer,
  RestaurantSeatInfoContainer,
  RestaurantSeatDetailContainer,
  RestaurantDecoreateButton,
  RestaurantDecorateButton,
  RestaurantSeatInfoWrapper,
  RestaurantTableNumberInfo,
  RestaurantTableInfoHr,
  ReservationInfoTitle,
  TableInfoWrapper,
  ReservationDetailContainer,
  ReservationDetail,
  ReservationDetailImage,
  PayPriceWrapper,
  ReservationDetailText,
  ReservationPriceContainer,
  ReservationDetailButton,
  ManImageWrapperStyled,
  DecoratePlzStyled,
  ButtonContainerStyled,
  BubbleTextWrapperStyled,
  BubbleTextStyled,
  ModalOverlayStyled,
  InfoFormStyled,
  LabelStyled,
  InputWrapperStyled,
  InputFloorWrapperStyled,
  InputFloorStyled,
  SettingModalContainer,
  ButtonWrapper,
  HrStyled,
  ModalTitleStyled,
  ModalContentWrapper,
  ModalButtonContainerStyled,
} from "./RestaurantSeat";
import SeatingMap from "../SeatingMap/SeatingMap.tsx";
import SeatDecorateModal from "../SeatDecorateModal/SeatDecorateModal.tsx";
import Button from "@/components/common/button/WEButton.tsx";
import Dropdown from "@/components/common/Dropdown/Dropdown.tsx";
import {
  selectRestaurantSize,
  selectRestaurantFloorCnt,
} from "@/stores/myRestaurantSlice.ts";
import Clock from "../../../../assets/restaurant/Clock.svg";
import People from "../../../../assets/restaurant/User.svg";
import Table from "../../../../assets/restaurant/table.svg";
import Person from "../../../../assets/restaurant/person.svg";
import Edit from "../../../../assets/restaurant/Edit Square.svg";
import Man from "@/assets/common/Man.png";
import Bubble from "@/assets/common/speech-bubble.png";

const RestaurantSeat = () => {
  const [seatId, setSeatId] = useState(7);
  const [occupiedList, setOccupiedList] = useState([]);
  const [isSeatDecorateModalOpen, setIsSeatDecorateModalOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMyRestaurant, setIsMyRestaurant] = useState(true);
  const [mappedIndex, setMappedIndex] = useState<number | undefined>(1);
  const [floor, setFloor] = useState<number | undefined>(undefined);

  const [dropdownItems, setDropdownItems] = useState<string[]>([]);
  const [dropdownWidth, setDropdownWidth] = useState<string>("10.375rem");
  const [selectedDropdownId, setSelectedDropdownId] = useState<number>(1);
  const [isShowOption, setIsShowOption] = useState<boolean>(false);

  const restaurantSize = useSelector(selectRestaurantSize);
  const restaurantFloorCnt = useSelector(selectRestaurantFloorCnt);

  const reRenderPlz = useSelector(
    (state: RootState) => state.reRenderPlz.reRender
  );

  useEffect(() => {
    setFloor(restaurantFloorCnt);
  }, [restaurantFloorCnt]);

  useEffect(() => {
    setDropdownItems([
      "소형 (50m² 이하)",
      "중형 (50m² ~ 150m²)",
      "대형 (150m² 이상)",
    ]);
    setDropdownWidth("11.375rem");
    setSelectedDropdownId(1);
    setFloor(undefined);
  }, []);

  useEffect(() => {
    setIsMyRestaurant(true);
  }, [reRenderPlz]);

  const selectedTableInfo = {
    startTime: "11:30",
    endTime: "12:30",
    memberCount: 4,
    tables: [3, 4, 7],
    reservationNickname: "리오넬",
    payPrice: 130000,
  };

  const reservationDetails = [
    {
      img: Clock,
      text: selectedTableInfo.startTime + "~" + selectedTableInfo.endTime,
    },
    {
      img: People,
      text: selectedTableInfo.memberCount + "명",
    },
    {
      img: Table,
      text: "테이블 " + selectedTableInfo.tables.join(","),
    },
    {
      img: Person,
      text: "예약자 " + selectedTableInfo.reservationNickname,
    },
  ];

  const handle404Error = () => {
    setIsMyRestaurant(false);
  };

  const handleModalOpen = () => {
    if (isMyRestaurant) {
      let mappedIndexValue;
      switch (restaurantSize) {
        case "SMALL":
          mappedIndexValue = 0;
          break;
        case "MEDIUM":
          mappedIndexValue = 1;
          break;
        case "LARGE":
          mappedIndexValue = 2;
          break;
        default:
          mappedIndexValue = 1;
          break;
      }

      setMappedIndex(mappedIndexValue);

      setIsSeatDecorateModalOpen(true);
    } else {
      setIsModalOpen(true);
    }

    console.log("mappedIndexValue: ", mappedIndex);
  };

  const handleSettingModalClose = () => {
    console.log("입력 값 초기화");
    setSelectedDropdownId(1);
    setFloor(undefined);
    close();
  };

  const handleSubmit = () => {
    console.log("floor: ", floor);
    console.log("restaurantSize: ", restaurantSize);
    if (floor === undefined || isNaN(floor) || floor == null) {
      window.alert("층을 입력해 주세요");
      return;
    }
    if (floor < 1) {
      window.alert("층 수를 입력해 주세요");
      return;
    }
    console.log("selectedDropdownId: ", selectedDropdownId);
    if (
      selectedDropdownId === undefined ||
      isNaN(selectedDropdownId) ||
      selectedDropdownId == null
    ) {
      window.alert("크기를 선택해 주세요");
      return;
    }
    setMappedIndex(selectedDropdownId);
    console.log("현재 MappedIndex: ", mappedIndex);
    close();
    setIsSeatDecorateModalOpen(true);
  };

  const close = () => {
    setIsModalOpen(false);
  };

  const handleDropdownOnSelect = (index: number) => {
    setSelectedDropdownId(index);
  };

  const handleDropdownOpen = () => setIsShowOption(true);
  const handleDropdownClose = () => setIsShowOption(false);

  return (
    <RestaurantSeatContainer>
      {!isMyRestaurant && (
        <DecoratePlzStyled>
          <ButtonContainerStyled>
            <img src={Bubble} className="speech-bubble" />
            <BubbleTextWrapperStyled>
              <BubbleTextStyled>매장 구조 등록이 필요해요!</BubbleTextStyled>
              <RestaurantDecoreateButton onClick={() => handleModalOpen()}>
                <p>매장 꾸미기</p>
                <RestaurantDecorateButton src={Edit} />
              </RestaurantDecoreateButton>
            </BubbleTextWrapperStyled>
          </ButtonContainerStyled>
          <ManImageWrapperStyled>
            <img src={Man} />
          </ManImageWrapperStyled>
        </DecoratePlzStyled>
      )}
      {isMyRestaurant && (
        <RestaurantSeatInfoContainer>
          <SeatingMap OccupiedList={occupiedList} on404Error={handle404Error} />
        </RestaurantSeatInfoContainer>
      )}
      {isMyRestaurant && (
        <RestaurantSeatDetailContainer>
          <RestaurantDecoreateButton onClick={() => handleModalOpen()}>
            <p>매장 꾸미기</p>
            <RestaurantDecorateButton src={Edit} />
          </RestaurantDecoreateButton>
          <RestaurantSeatInfoWrapper>
            <RestaurantTableNumberInfo>
              <span>{seatId}</span>번 테이블
            </RestaurantTableNumberInfo>
            <RestaurantTableInfoHr />
            <TableInfoWrapper>
              <ReservationInfoTitle>예약 정보</ReservationInfoTitle>
              <ReservationDetailContainer>
                {reservationDetails.map((content, index) => (
                  <ReservationDetail key={index}>
                    <ReservationDetailImage src={content.img} alt="img" />
                    <ReservationDetailText>
                      {content.text}
                    </ReservationDetailText>
                  </ReservationDetail>
                ))}
              </ReservationDetailContainer>
              <ReservationPriceContainer>
                <PayPriceWrapper>
                  결제 금액 ₩ {selectedTableInfo.payPrice.toLocaleString()}
                </PayPriceWrapper>
                <ReservationDetailButton>예약 상세보기</ReservationDetailButton>
              </ReservationPriceContainer>
            </TableInfoWrapper>
          </RestaurantSeatInfoWrapper>
        </RestaurantSeatDetailContainer>
      )}
      {isSeatDecorateModalOpen && (
        <SeatDecorateModal
          onClose={() => setIsSeatDecorateModalOpen(false)}
          dropdownId={mappedIndex}
          floor={floor}
        />
      )}

      {isModalOpen && (
        <ModalOverlayStyled
          $isModalOpen={isModalOpen}
          onClick={() => handleSettingModalClose()}
        >
          <SettingModalContainer onClick={(e) => e.stopPropagation()}>
            <ModalContentWrapper>
              <ModalTitleStyled>
                매장 크기와 층 수를 선택해 주세요
              </ModalTitleStyled>
              <HrStyled></HrStyled>
              <div>
                <InfoFormStyled>
                  <InputWrapperStyled>
                    <LabelStyled>크기</LabelStyled>
                    <div>
                      <Dropdown
                        width={dropdownWidth}
                        height="30px"
                        isShowOption={isShowOption}
                        items={dropdownItems}
                        selectedId={selectedDropdownId}
                        placeholder="카테고리를 선택하세요"
                        onOpen={handleDropdownOpen}
                        onClose={handleDropdownClose}
                        onSelect={handleDropdownOnSelect}
                      />
                    </div>
                  </InputWrapperStyled>
                  <InputWrapperStyled>
                    <LabelStyled>층 수</LabelStyled>
                    <InputFloorWrapperStyled>
                      <InputFloorStyled
                        type="number"
                        min={1}
                        max={5}
                        value={floor !== undefined && floor > 0 ? floor : ""}
                        inputMode="numeric"
                        onChange={(e) => {
                          const value = e.target.value;

                          if (value === "") {
                            setFloor(undefined);
                          } else {
                            const numericValue = parseInt(value, 10);

                            if (numericValue >= 1 && numericValue <= 5) {
                              setFloor(numericValue);
                            } else if (numericValue < 1) {
                              setFloor(1);
                            } else if (numericValue > 5) {
                              setFloor(5);
                            }
                          }
                        }}
                      />
                      <div className="floor-label">층</div>
                    </InputFloorWrapperStyled>
                  </InputWrapperStyled>
                </InfoFormStyled>
              </div>
            </ModalContentWrapper>
            <ModalButtonContainerStyled>
              <ButtonWrapper>
                <Button size="long" onClick={handleSubmit}>
                  확인
                </Button>
              </ButtonWrapper>
            </ModalButtonContainerStyled>
          </SettingModalContainer>
        </ModalOverlayStyled>
      )}
    </RestaurantSeatContainer>
  );
};

export default RestaurantSeat;
