import {
  clientInstance,
  authClientInstance,
  authWithRefreshClientInstance,
} from "@/utils/http-client";

export const getMyInfo = async () => {
  return await authClientInstance
    .get("/api/users")
    .then((result) => result)
    .catch((error) => error);
};

export const reissue = async () => {
  return await authWithRefreshClientInstance
    .get("/api/users/reissue")
    .then((result) => {
      console.log(result);
      return result;
    })
    .catch((error) => {
      console.log(error);
      return error;
    });
};

export const checkNicknameDuplicate = async (nickname: string) => {
  return await authClientInstance
    .post("/api/public/users/check-nickname", {
      nickname: nickname,
    })
    .then((result) => result)
    .catch((error) => error);
};
