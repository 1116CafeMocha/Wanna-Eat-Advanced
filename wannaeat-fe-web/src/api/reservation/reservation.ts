import { authClientInstance } from "@/utils/http-client";

// 공통 에러 핸들링 함수
const handleApiError = (error: unknown, message: string): void => {
  console.error(`${message}:`, error);
  throw error;
};

// 서빙 처리 API
export const serveOrders = async (
  reservationId: number,
  orderIdList: number[]
) => {
  return await authClientInstance
    .post("/api/orders/reservation/" + reservationId + "/serve", {
      orderIdList,
    })
    .then((response) => response.data.data)
    .catch((error) => handleApiError(error, "Failed to serve orders"));
};

// 사업자 예약 상세 조회 API
export const getBusinessReservationDetails = async (reservationId: number) => {
  return await authClientInstance
    .get("/api/orders/manager/reservation/" + reservationId)
    .then((response) => response.data.data)
    .catch((error) =>
      handleApiError(error, "Failed to fetch business reservation details")
    );
};

// 일자별 전체 예약 현황 API
export const getReservationInfoByDay = async (
  date: string,
  page: number,
  size: number
) => {
  try {
    const response = await authClientInstance.get(
      `/api/reservations/restaurants?date=${date}&page=${page}&size=${size}`
    );
    console.log("일자별 예약", response.data);
    return response.data;
  } catch (error) {
    handleApiError(error, "Failed to serve orders");
    return { success: false };
  }
};

export const getMonthReservations = async (
  restaurantId: number,
  year: number,
  month: number
) => {
  return await authClientInstance
    .get(
      "/api/restaurants/statistics/reservation-count" +
        "?year=" +
        year +
        "&month=" +
        month
    )
    .then((response) => response.data.data)
    .catch((error) => error);
};
