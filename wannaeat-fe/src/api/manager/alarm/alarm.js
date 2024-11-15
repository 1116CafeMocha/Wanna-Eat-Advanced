import { clientInstance, authClientInstance } from 'utils/http-client';

// 카테고리별 알림 목록 조회(변경 완)
export const getAlarms = async () => {
    return await authClientInstance
      .get('/api/users/alarms')
      .then((result) => result)
      .catch((error) => error);
  };