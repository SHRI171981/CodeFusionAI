import axios from "axios";
import { mockAdapter } from "./mockBackend";

// By default the app runs on its built-in demo backend (see mockBackend.js).
// To use a real API, build with VITE_USE_REAL_API=true and VITE_API_URL=<your backend>.
const useRealApi = import.meta.env.VITE_USE_REAL_API === "true";

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/",
  ...(useRealApi ? {} : { adapter: mockAdapter }),
});

// Automatically attach the login token to all requests
apiClient.interceptors.request.use(config => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
