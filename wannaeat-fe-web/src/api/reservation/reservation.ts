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
    const response = await authClientInstance.post(`${API_BASE_URL}/api/reservation/${reservationId}/orders/serve`, {
      orderIdList,
    });
    return { success: true, data: response.data };
  } catch (error) {
    handleApiError(error, 'Failed to serve orders');
    return { success: false };
  }
};