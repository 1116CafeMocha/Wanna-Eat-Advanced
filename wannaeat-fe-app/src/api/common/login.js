import {
  authClientInstance,
  authWithRefreshClientInstance,
} from '../../utils/http-client';

// access, refresh 토큰 재발급 요청(변경 완)
export const getToken = async () => {
  return await authWithRefreshClientInstance
    .get('/api/users/reissue')
    .then((result) => result)
    .catch((error) => console.log(error));
};

// fcm 토큰 갱신
export const giveFcmToken = async (token) => {
  return await authClientInstance
    .post('api/users/alarms', { fcmToken: token })
    .then((result) => result)
    .catch((error) => error);
};
