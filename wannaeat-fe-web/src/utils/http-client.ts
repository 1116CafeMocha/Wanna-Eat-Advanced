import axios from "axios";

let accessToken: string = "";

const setAccessToken = (newAccessToken: string) => {
  accessToken = newAccessToken;
};

// access만 보낼때
const createAuthClientInstance = () => {
  const instance = axios.create({
    baseURL: import.meta.env.VITE_REST_API_URL,
    timeout: 20000,
    headers: {
      "Content-Type": "application/json",
      "Authorization-wannaeat": accessToken,
      "Access-Control-Allow-Origin": import.meta.env.VITE_CLIENT_URL,
      "Access-Control-Allow-Credentials": "true",
    },
    withCredentials: false,
  });
  return instance;
};

// refresh도 보낼때
const createAuthWithRefreshClientInstance = () => {
  const instance = axios.create({
    baseURL: import.meta.env.VITE_REST_API_URL,
    timeout: 20000,
    headers: {
      "Content-Type": "application/json",
      "Authorization-wannaeat": accessToken,
      "Access-Control-Allow-Origin": import.meta.env.VITE_CLIENT_URL,
      "Access-Control-Allow-Credentials": "true",
    },
    withCredentials: true,
  });
  return instance;
};

export const authClientInstance = createAuthClientInstance();
export const authWithRefreshClientInstance =
  createAuthWithRefreshClientInstance();
