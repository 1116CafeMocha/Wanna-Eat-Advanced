import { authClientInstance } from "@/utils/http-client";

// 공통 에러 핸들링 함수
const handleApiError = (error: unknown, message: string): void => {
  console.error(`${message}:`, error);
  throw error;
};

export const getAlarms = async () => {
  try {
    const response = await authClientInstance.get("/api/users/alarms");
    return response.data;
  } catch (error) {
    handleApiError(error, "Failed to get alarms");
  }
};

export const giveFcmToken = async (token: string) => {
  try {
    const response = await authClientInstance.post("api/users/alarms", {
      fcmToken: token,
    });
    return response.data;
  } catch (error) {
    handleApiError(error, "Failed to give fcm token");
  }
};
