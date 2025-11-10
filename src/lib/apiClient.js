import axios from "axios";

export const apiClient = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // TODO: 전역 상태를 사용한다면 여기에서 세션 만료 처리를 연결하세요.
      // 예: window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);



