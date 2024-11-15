import { authClientInstance, clientInstance } from '../../utils/http-client';

// 내 예약 목록 조회(변경 완)
export const getMyReservation = async () => {
  return await authClientInstance
    .get('/api/reservations/users')
    .then((result) => result.data)
    .catch((error) => error);
};

// 예약 상세 조회(변경 완)
export const getReservationDetail = async (reservationId) => {
  return await authClientInstance
    .get(`/api/reservations/${reservationId}/users`)
    .then((result) => result)
    .catch((error) => error);
};

// 예약 취소(변경 완)
export const cancelReservation = async (reservationId) => {
  return await authClientInstance
    .delete('/api/reservations/' + reservationId)
    .then((result) => result)
    .catch((error) => error);
};

// 최우선 방문 예정 식당 조회(변경 완)
export const getPriorityVisitingRestaurant = async () => {
  return await authClientInstance
    .get('/api/reservations/users/recent')
    .then((result) => result)
    .catch((error) => error);
};

// 날짜별 예약 가능 테이블 목록 조회(변경 완)
export const getReservationTableByDate = async (
  restaurantId,
  date,
  startTime,
  endTime
) => {
  return await authClientInstance
    .get(
      `/api/reservations/restaurants/${restaurantId}/available-tables?date=${date}&startTime=${startTime}&endTime=${endTime}`
    )
    .then((result) => result)
    .catch((error) => error);
};

// 본인이 에약 많이 한 식당 5개 조회(변경 완)
export const getTop5Reservations = async () => {
  return await authClientInstance
    .get('/api/statistics/users/reservations')
    .then((result) => result)
    .catch((error) => error);
};

// 예약 퇴실(변경 완)
export const exitReservation = async (url) => {
  return await clientInstance
    .patch('/api/public/reservations', {
      reservationUrl: url,
    })
    .then((result) => result)
    .catch((error) => error);
};
