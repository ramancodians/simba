import { useMutation, useQuery } from "@tanstack/react-query";
import { authApi, LoginCredentials } from "../apis/authApi";

/**
 * Hook for user login
 */
export const useLogin = () => {
  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),
  });
};

/**
 * Hook for fetching user info
 */
export const useUserInfo = () => {
  return useQuery({
    queryKey: ["userInfo"],
    queryFn: () => authApi.getUserInfo(),
    retry: false,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

/**
 * Hook for logout
 */
export const useLogout = () => {
  return useMutation({
    mutationFn: () => authApi.logout(),
  });
};
