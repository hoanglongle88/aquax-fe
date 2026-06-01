import axios, { type AxiosError, type InternalAxiosRequestConfig } from "axios";
import type { ApiResponse, AuthSession } from "../interfaces";
import { API_URL, STORAGE_KEYS } from "../constants";
import { storageUtil } from "../libs";
import { env } from "./env";

export const httpClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15_000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Required for httpOnly cookies (refresh token)
});

// Track if we're currently refreshing
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: Error) => void;
}> = [];

const processQueue = (error: Error | null, token: string | null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else if (token) {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Request interceptor - Add access token to headers
httpClient.interceptors.request.use((config) => {
  const token = storageUtil.getString(STORAGE_KEYS.AUTH_TOKEN);

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Response interceptor - Handle 401 and auto-refresh
httpClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // If error is 401 and we haven't tried to refresh yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      // Skip refresh for login/refresh endpoints
      if (
        originalRequest.url?.includes(API_URL.AUTH.LOGIN) ||
        originalRequest.url?.includes(API_URL.AUTH.REFRESH)
      ) {
        return Promise.reject(error);
      }

      // If we're already refreshing, queue this request
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return httpClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Call refresh endpoint - refresh token is sent via httpOnly cookie
        const response = await axios.post<
          ApiResponse<Omit<AuthSession, "refreshToken">>
        >(
          `${env.apiBaseUrl}${API_URL.AUTH.REFRESH}`,
          {},
          { withCredentials: true },
        );

        const session: AuthSession = {
          ...response.data.data,
          refreshToken: "httpOnly",
        };

        // Store new tokens (refresh token is httpOnly cookie, not in response)
        storageUtil.setString(STORAGE_KEYS.AUTH_TOKEN, session.accessToken);
        storageUtil.remove(STORAGE_KEYS.REFRESH_TOKEN);
        storageUtil.setString(
          STORAGE_KEYS.AUTH_USER,
          JSON.stringify(session.user),
        );

        // Update authorization header
        originalRequest.headers.Authorization = `Bearer ${session.accessToken}`;

        // Process queued requests
        processQueue(null, session.accessToken);

        return httpClient(originalRequest);
      } catch (refreshError) {
        // Refresh failed, clear session
        processQueue(refreshError as Error, null);
        storageUtil.remove(STORAGE_KEYS.AUTH_TOKEN);
        storageUtil.remove(STORAGE_KEYS.REFRESH_TOKEN);
        storageUtil.remove(STORAGE_KEYS.AUTH_USER);
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);
