import { createSlice, PayloadAction } from "@reduxjs/toolkit";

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

interface RestaurantState {
  managerFormData: ManagerFormData;
  reservationDetails: any[];
  restaurantId: number | null;
  restaurantSize: string;
  restaurantFloorCnt: number;
  reservationList: any[];
  selectedIndex: number;
}

const initialState: RestaurantState = {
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
  reservationDetails: [],
  restaurantId: null,
  restaurantSize: "",
  restaurantFloorCnt: -1,
  reservationList: [],
  selectedIndex: 0,
};

const restaurantSlice = createSlice({
  name: "restaurant",
  initialState,
  reducers: {
    setReservationList(state, action: PayloadAction<any[]>) {
      state.reservationList = action.payload;
    },
    setRestaurantSize(state, action: PayloadAction<string>) {
      state.restaurantSize = action.payload;
    },
    setRestaurantFloorCnt(state, action: PayloadAction<number>) {
      state.restaurantFloorCnt = action.payload;
    },
    setManagerFormData(
      state,
      action: PayloadAction<{ field: string; value: string | number }>
    ) {
      const { field, value } = action.payload;
      (state.managerFormData as any)[field] = value;
    },
    setReservationDetails(state, action: PayloadAction<any[]>) {
      state.reservationDetails = action.payload;
    },
    setIsRegistered(state, action: PayloadAction<boolean>) {
      // 이후 수정
    },
    setRestaurantId(state, action: PayloadAction<number | null>) {
      state.restaurantId = action.payload;
    },
    setSelectedIndex(state, action: PayloadAction<number>) {
      state.selectedIndex = action.payload;
    },
  },
});

export const {
  setReservationList,
  setRestaurantSize,
  setRestaurantFloorCnt,
  setManagerFormData,
  setReservationDetails,
  setRestaurantId,
  setSelectedIndex,
} = restaurantSlice.actions;
export default restaurantSlice.reducer;
