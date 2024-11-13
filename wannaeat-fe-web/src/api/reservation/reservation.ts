import { authClientInstance } from "@/utils/http-client";

// 공통 에러 핸들링 함수
const handleApiError = (error: unknown, message: string): void => {
  console.error(`${message}:`, error);
  throw error;
};

// API 엔드포인트 상수
const API_BASE_URL = import.meta.env.VITE_REST_API_URL;

// 서빙 처리 API
export const serveOrders = async (
  reservationId: string,
  orderIdList: string[]
): Promise<{ success: boolean; data?: unknown }> => {
  try {
    const response = await authClientInstance.post(
      `/api/reservation/${reservationId}/orders/serve`,
      {
        orderIdList,
      }
    );
    return { success: true, data: response.data };
  } catch (error) {
    handleApiError(error, "Failed to serve orders");
    return { success: false };
  }
};

// 일자별 전체 예약 현황 API
export const getReservationInfoByDay = async (
  date: string,
  page: number,
  size: number
) => {
  try {
    // const response = await authClientInstance.get(
    //   `/api/reservations/restaurants?date=${date}&page=${page}&size=${size}`
    // );
    const response = await authClientInstance.get(
      `/api/restaurants/reservation?date=${date}&page=${page}&size=${size}`
    );
    console.log("일자별 예약", response.data);
    return response.data;
  } catch (error) {
    handleApiError(error, "Failed to serve orders");
    return { success: false };
  }
};
