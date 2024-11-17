import { clientInstance } from "@/utils/http-client";

// 비회원 매장 입장 QR 생성
export const createQR = async (restaurantId: number): Promise<any> => {
  try {
    const result = await clientInstance.post(
      "/api/public/reservations/restaurant/qr",
      { restaurantId }
    );
    return result;
  } catch (error) {
    return error;
  }
};
