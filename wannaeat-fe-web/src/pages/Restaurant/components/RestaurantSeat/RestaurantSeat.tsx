import { useState, useEffect } from "react";
import { RootState } from "@/stores/store.ts";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { authClientInstance } from "@/utils/http-client.ts";
import { AxiosError } from "axios";
import { getBusinessReservationDetails } from "@/api/reservation/reservation.ts";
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
  TempDivStyled,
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

interface ReservationDetails {
  reservationEndTime: string;
  reservationId: number;
  reservationStartTime: string;
  tableId: number;
}

interface ReservationData {
  reservationDate: string;
  reservationStartTime: string;
  reservationEndTime: string;
  memberCnt: number;
  memberName: string;
  reservationMenuList: Array<any>;
  tableList: number[];
  allPaymentsCompleted: boolean;
}

const RestaurantSeat = () => {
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

  const [reservationDetails, setReservationDetails] =
    useState<ReservationDetails | null>(null);
  const [reservationData, setReservationData] =
    useState<ReservationData | null>(null);

  const restaurantSize = useSelector(selectRestaurantSize);
  const restaurantFloorCnt = useSelector(selectRestaurantFloorCnt);

  const reRenderPlz = useSelector(
    (state: RootState) => state.reRenderPlz.reRender
  );

  const navigate = useNavigate();

  useEffect(() => {
    setFloor(restaurantFloorCnt);
  }, [restaurantFloorCnt]);

  useEffect(() => {
    if (reservationDetails?.reservationId !== undefined) {
      const fetchReservationDetails = async () => {
        try {
          const data = await getBusinessReservationDetails(
            reservationDetails?.reservationId
          );
          setReservationData(data);
        } catch (error) {
          console.error("Failed to fetch reservation details:", error);
        }
      };
      fetchReservationDetails();
    }
  }, [reservationDetails]);

  useEffect(() => {
    setDropdownItems([
      "소형 (50m² 이하)",
      "중형 (50m² ~ 150m²)",
      "대형 (150m² 이상)",
    ]);
    setDropdownWidth("11.375rem");
    setSelectedDropdownId(1);
    setFloor(undefined);
    fetchMainData();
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

  const formatTime = (timeString: string): string => {
    if (!timeString) return "";
    const [hours, minutes] = timeString.split(":");
    return `${parseInt(hours, 10)}시 ${parseInt(minutes, 10)}분`;
  };

  const reservationDetailss = [
    {
      img: Clock,
      text:
        reservationDetails?.reservationStartTime &&
        reservationDetails?.reservationEndTime
          ? `${formatTime(
              reservationDetails.reservationStartTime
            )} ~ ${formatTime(reservationDetails.reservationEndTime)}`
          : "",
    },
    {
      img: People,
      text: selectedTableInfo.memberCount + "명",
    },
    {
      img: Table,
      text: "테이블 " + reservationData?.tableList.join(","),
    },
    {
      img: Person,
      text: "예약자 " + reservationData?.memberName,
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

      setFloor(restaurantFloorCnt);
      setIsSeatDecorateModalOpen(true);
    } else {
      setSelectedDropdownId(1);
      setFloor(undefined);
      setIsModalOpen(true);
    }
  };

  const handleSettingModalClose = () => {
    close();
  };

  const handleSubmit = () => {
    if (floor === undefined || isNaN(floor) || floor == null) {
      window.alert("층을 입력해 주세요");
      return;
    }
    if (floor < 1) {
      window.alert("층 수를 입력해 주세요");
      return;
    }
    if (
      selectedDropdownId === undefined ||
      isNaN(selectedDropdownId) ||
      selectedDropdownId == null
    ) {
      window.alert("크기를 선택해 주세요");
      return;
    }
    setMappedIndex(selectedDropdownId);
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

  const fetchMainData = async () => {
    try {
      const response = await authClientInstance.get(
        `/api/reservations/users/restaurants`
      );

      const data = response.data.data;

      setOccupiedList(data.currentReservedTables);
    } catch (error) {
      if (error instanceof AxiosError) {
        if (error.response) {
          if (error.response.status === 404) {
            setIsMyRestaurant(false);
          } else {
            console.error("사업자 메인 데이터 요청 오류:", error);
          }
        }
      } else {
        console.log(error);
      }
      return;
    }
  };

  const handleReservationDetails = (details: any) => {
    setReservationDetails(details);
  };

  const handleGoDetail = () => {
    navigate(`/reservation/detail/${reservationDetails?.reservationId}`);
  };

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
          <SeatingMap
            OccupiedList={occupiedList}
            on404Error={handle404Error}
            onReservationDetails={handleReservationDetails}
          />
        </RestaurantSeatInfoContainer>
      )}
      {isMyRestaurant && (
        <RestaurantSeatDetailContainer>
          <RestaurantDecoreateButton onClick={() => handleModalOpen()}>
            <p>매장 꾸미기</p>
            <RestaurantDecorateButton src={Edit} />
          </RestaurantDecoreateButton>
          {!reservationDetails && <TempDivStyled></TempDivStyled>}
          {reservationDetails && (
            <RestaurantSeatInfoWrapper>
              <RestaurantTableNumberInfo>
                <span>{reservationDetails?.tableId}</span>번 테이블
              </RestaurantTableNumberInfo>
              <RestaurantTableInfoHr />
              <TableInfoWrapper>
                <ReservationInfoTitle>예약 정보</ReservationInfoTitle>
                <ReservationDetailContainer>
                  {reservationDetailss.map((content, index) => (
                    <ReservationDetail key={index}>
                      <ReservationDetailImage src={content.img} alt="img" />
                      <ReservationDetailText>
                        {content.text}
                      </ReservationDetailText>
                    </ReservationDetail>
                  ))}
                </ReservationDetailContainer>
                <ReservationPriceContainer>
                  <ReservationDetailButton onClick={() => handleGoDetail()}>
                    예약 상세보기
                  </ReservationDetailButton>
                </ReservationPriceContainer>
              </TableInfoWrapper>
            </RestaurantSeatInfoWrapper>
          )}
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
