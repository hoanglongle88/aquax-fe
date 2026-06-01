import type {
  ApiResponse,
  AuthSession,
  Credentials,
} from "@app/core/interfaces";
import { httpClient } from "@app/core/config/axios.config";
import { API_URL, STORAGE_KEYS } from "@app/core/constants";
import { storageUtil } from "@app/core/libs";

/**
 * Auth API dùng object service để thống nhất với các domain API khác.
 * Refresh token được backend set qua httpOnly cookie nên frontend chỉ lưu access token.
 */
export const authAPI = {
  async login(credentials: Credentials): Promise<AuthSession> {
    const { data } = await httpClient.post<
      ApiResponse<Omit<AuthSession, "refreshToken">>
    >(API_URL.AUTH.LOGIN, {
      email: credentials.email,
      password: credentials.password,
    });

    return {
      ...data.data,
      refreshToken: "httpOnly",
    };
  },

  async refreshToken(refreshToken: string): Promise<AuthSession> {
    void refreshToken;
    const { data } = await httpClient.post<
      ApiResponse<Omit<AuthSession, "refreshToken">>
    >(API_URL.AUTH.REFRESH);

    return {
      ...data.data,
      refreshToken: "httpOnly",
    };
  },

  async logout() {
    const { data } = await httpClient.post<ApiResponse<{ success: boolean }>>(
      API_URL.AUTH.LOGOUT,
    );

    storageUtil.remove(STORAGE_KEYS.AUTH_TOKEN);
    storageUtil.remove(STORAGE_KEYS.REFRESH_TOKEN);
    storageUtil.remove(STORAGE_KEYS.AUTH_USER);

    return data;
  },
};
