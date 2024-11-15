import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "@/stores/store";

// 상태 인터페이스 정의
interface ManagerFormData {
  name: string;
  number: string;
  address: string;
  phone: string;
  restaurantName: string;
  businessType: number;
  lat: number;
  lng: number;
  restaurantOpenTime: string;
  restaurantCloseTime: string;
  depositPerMember: string;
}

interface MyRestaurantState {
  managerFormData: ManagerFormData;
  // reservationDetails: any[]; // 실제 데이터 타입에 맞춰 수정
  restaurantId: number | null;
  restaurantSize: string;
  restaurantFloorCnt: number;
  // reservationList: any[]; // 실제 데이터 타입에 맞춰 수정
  isRegistered: boolean;
  selectedIndex: number;
}

// 초기 상태 정의
const initialState: MyRestaurantState = {
  managerFormData: {
    name: "",
    number: "",
    address: "",
    phone: "",
    restaurantName: "",
    businessType: -1,
    lat: 0,
    lng: 0,
    restaurantOpenTime: "",
    restaurantCloseTime: "",
    depositPerMember: "",
  },
  // reservationDetails: [],
  restaurantId: null,
  restaurantSize: "",
  restaurantFloorCnt: -1,
  // reservationList: [],
  isRegistered: false,
  selectedIndex: 0,
};

// 슬라이스 생성
const myRestaurantSlice = createSlice({
  name: "myRestaurant",
  initialState,
  reducers: {
    // setReservationList(state, action: PayloadAction<any[]>) {
    //   state.reservationList = action.payload;
    // },
    setRestaurantSize(state, action: PayloadAction<string>) {
      state.restaurantSize = action.payload;
    },
    setRestaurantFloorCnt(state, action: PayloadAction<number>) {
      state.restaurantFloorCnt = action.payload;
    },
    // setManagerFormData(
    //   state,
    //   action: PayloadAction<{ field: keyof ManagerFormData; value: any }>
    // ) {
    //   const { field, value } = action.payload;
    //   state.managerFormData[field] = value;
    // },
    // setReservationDetails(state, action: PayloadAction<any[]>) {
    //   state.reservationDetails = action.payload;
    // },
    setIsRegistered(state, action: PayloadAction<boolean>) {
      state.isRegistered = action.payload;
    },
    setRestaurantId(state, action: PayloadAction<number | null>) {
      state.restaurantId = action.payload;
    },
    setSelectedIndex(state, action: PayloadAction<number>) {
      state.selectedIndex = action.payload;
    },
  },
});

// 액션 생성자 내보내기
export const {
  // setReservationList,
  setRestaurantSize,
  setRestaurantFloorCnt,
  // setManagerFormData,
  // setReservationDetails,
  setIsRegistered,
  setRestaurantId,
  setSelectedIndex,
} = myRestaurantSlice.actions;

// 상태 선택자 내보내기
export const selectMyRestaurant = (state: RootState) => state.restaurant;
export const selectRestaurantSize = (state: RootState) =>
  state.restaurant.restaurantSize;
export const selectRestaurantFloorCnt = (state: RootState) =>
  state.restaurant.restaurantFloorCnt;

// 리듀서 내보내기
export default myRestaurantSlice.reducer;
