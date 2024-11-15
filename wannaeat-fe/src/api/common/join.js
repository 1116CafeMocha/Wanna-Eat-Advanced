import { clientInstance, authClientInstance } from '../../utils/http-client';

// 닉네임 중복 체크(변경 완)
export const checkNickname = async (nickname) => {
  return await authClientInstance
    .post('/api/public/users/check-nickname', { nickname: nickname })
    .then((result) => result)
    .catch((error) => error);
};

// 인증코드 전송(변경 완)
export const sendCode = async (phoneNumber, socialType) => {
  return await authClientInstance
    .post('/api/public/users/send-code', {
      socialType: socialType,
      phone: phoneNumber,
    })
    .then((result) => result)
    .catch((error) => error);
};

// 인증코드 검증(변경 완)
export const verifyCode = async (code, phone, socialType) => {
  return await authClientInstance
    .post('/api/public/users/verify-code', {
      socialType: socialType,
      phone: phone,
      code: code,
    })
    .then((result) => result)
    .catch((error) => error);
};

// 회원가입(변경 완)
export const signUp = async (request) => {
  return await authClientInstance
    .post('/api/users/signup', request)
    .then((result) => result)
    .catch((error) => error);
};
