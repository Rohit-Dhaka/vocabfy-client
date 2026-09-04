


import axios from "axios";

let accessToken = null;

export const setApiAccessToken = (token) => {
  accessToken = token;
};

const api = axios.create({
  baseURL: "http://localhost:3000/api/",
  // baseURL: "https://vocabfy-server.onrender.com/api/",
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

export default api;