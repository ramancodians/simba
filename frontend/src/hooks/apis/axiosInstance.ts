import axios from "axios";
import { getAuthToken } from "../../utils/auth";

const API_BASE_URL = "http://localhost:4001/api";

// Create axios instance with default config
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error status
      throw {
        message: error.response.data?.message || "An error occurred",
        status: error.response.status,
      };
    } else if (error.request) {
      // Request was made but no response received
      throw {
        message: "Network error. Please check your connection and try again.",
        status: 0,
      };
    } else {
      // Something else happened
      throw {
        message: error.message || "An error occurred",
        status: 0,
      };
    }
  }
);

export default axiosInstance;
