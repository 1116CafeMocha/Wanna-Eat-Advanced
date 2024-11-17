import { clientInstance } from 'utils/http-client';

// 비회원 매장 입장 QR생성
export const createQR = async (restaurantId) => {
  return await clientInstance
    .post('/api/public/reservations/restaurant/qr', { restaurantId })
    .then((result) => result)
    .catch((error) => error);
};
