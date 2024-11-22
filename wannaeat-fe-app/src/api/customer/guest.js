import { clientInstance } from 'utils/http-client';

// 비회원 매장 입장 QR생성
export const createQR = async (restaurantId) => {
  return await clientInstance
    .post('/api/public/reservations/restaurant/qr', { restaurantId })
    .then((result) => result)
    .catch((error) => error);
};

// QR 입장 시 가게 정보 조회
export const getRestaurantByQR = async (token) => {
  return await clientInstance
    .get(`/api/public/reservations/qr?token=${token}`)
    .then((result) => result)
    .catch((error) => error);
};

// 날짜별 예약 가능 테이블
export const getTables = async (
  restaurantId,
  token,
  date,
  startTime,
  endTime
) => {
  return await clientInstance
    .get(
      `/api/public/reservations/restaurants/${restaurantId}/available-tables?token=${token}&date=${date}&startTime=${startTime}&endTime=${endTime}`
    )
    .then((result) => result)
    .catch((error) => error);
};
