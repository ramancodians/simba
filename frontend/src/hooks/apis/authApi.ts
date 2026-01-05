import axiosInstance from "./axiosInstance";

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: object;
}

export interface ApiError {
  message: string;
  status?: number;
}

/**
 * Login to Simba Beer app
 */
export const authApi = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await axiosInstance.post("/auth/login", credentials);
    return response.data;
  },

  /**
   * Get user information
   */
  getUserInfo: async (): Promise<object> => {
    const response = await axiosInstance.get("/auth/me");
    return response.data;
  },

  /**
   * Logout (optional server-side logout)
   */
  logout: async (): Promise<void> => {
    try {
      await axiosInstance.post("/auth/logout");
    } catch (error) {
      console.error("Logout error:", error);
    }
  },
};
