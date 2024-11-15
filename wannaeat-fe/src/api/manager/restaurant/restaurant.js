import { authClientInstance } from 'utils/http-client';

// 매장 등록(변경 완)
export const registRestaurant = async (restaurantData) => {
  return await authClientInstance
    .post('/api/restaurants', restaurantData)
    .then((result) => result)
    .catch((error) => error);
};

// 매장 상세 조회(변경 완)
export const getRestaurantData = async (restaurantId) => {
  return await authClientInstance
    .get(`/api/public/restaurants/${restaurantId}`)
    .then((result) => result)
    .catch((error) => error);
};

// 매장 수정(변경 완)
export const updateRestaurant = async (restaurantId, restaurantData) => {
  return await authClientInstance
    .patch(`/api/restaurants/${restaurantId}`, restaurantData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    .then((result) => result)
    .catch((error) => error);
};
