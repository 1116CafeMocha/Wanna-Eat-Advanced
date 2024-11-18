import {
  authClientInstance,
  authWithRefreshClientInstance,
} from "@/utils/http-client";

export const signUp = async (nickname: string, phone: string) => {
  return await authClientInstance
    .post("/api/users/signup", {
      nickname: nickname,
      phone: phone,
      role: "MANAGER",
      gender: "FEMALE",
      birthYear: new Date().getFullYear(),
    })
    .then((result) => result)
    .catch((error) => error);
};

export const getMyInfo = async () => {
  return await authClientInstance
    .get("/api/users")
    .then((result) => result)
    .catch((error) => error);
};

export const reissue = async () => {
  return await authWithRefreshClientInstance
    .get("/api/users/reissue")
    .then((result) => result)
    .catch((error) => error);
};

export const checkNicknameDuplicate = async (nickname: string) => {
  return await authClientInstance
    .post("/api/public/users/check-nickname", {
      nickname: nickname,
    })
    .then((result) => result)
    .catch((error) => error);
};

export const sendPhoneNumberCode = async (
  phoneNumber: string,
  socialType: string
) => {
  return await authClientInstance
    .post("/api/public/users/send-code", {
      phone: phoneNumber,
      socialType: socialType,
    })
    .then((result) => result)
    .catch((error) => error);
};

export const verifyPhoneNumber = async (
  phoneNumber: string,
  socialType: string,
  code: string
) => {
  return await authClientInstance
    .post("/api/public/users/verify-code", {
      phone: phoneNumber,
      socialType: socialType,
      code: code,
    })
    .then((result) => result)
    .catch((error) => error);
};

export const signOut = async () => {
  return await authClientInstance
    .post("/api/users/signout")
    .then((result) => result)
    .catch((error) => error);
};

export const editNickname = async (newNickname: string) => {
  return await authClientInstance
    .patch("/api/users/nickname", {
      nickname: newNickname,
    })
    .then((result) => result)
    .catch((error) => error);
};
