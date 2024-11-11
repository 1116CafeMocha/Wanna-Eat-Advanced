import {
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
