import { App } from "antd";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { ROUTE_PATHS, STORAGE_KEYS } from "@app/core/constants";
import {
  AUTH_ROLE,
  type AuthSession,
  type Credentials,
} from "@app/core/interfaces";
import { storageUtil } from "@app/core/libs";
import { useAppDispatch, useAppSelector } from "@app/core/redux";
import { clearAuthSession, setAuthSession } from "@app/core/redux/slices";
import { authAPI } from "@app/core/services";

const persistSession = (session: AuthSession) => {
  storageUtil.setString(STORAGE_KEYS.AUTH_TOKEN, session.accessToken);
  if (session.refreshToken && session.refreshToken !== "httpOnly") {
    storageUtil.setString(STORAGE_KEYS.REFRESH_TOKEN, session.refreshToken);
  } else {
    storageUtil.remove(STORAGE_KEYS.REFRESH_TOKEN);
  }
  storageUtil.setString(STORAGE_KEYS.AUTH_USER, JSON.stringify(session.user));
};

const clearSessionStorage = () => {
  storageUtil.remove(STORAGE_KEYS.AUTH_TOKEN);
  storageUtil.remove(STORAGE_KEYS.REFRESH_TOKEN);
  storageUtil.remove(STORAGE_KEYS.AUTH_USER);
};

export const useAuth = () => {
  const { message } = App.useApp();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const auth = useAppSelector((state) => state.auth);

  const loginMutation = useMutation({
    mutationFn: (credentials: Credentials) => authAPI.login(credentials),
    onSuccess: (session) => {
      persistSession(session);
      dispatch(setAuthSession(session));
      message.success("Đăng nhập thành công.");
      navigate(
        session.user.role === AUTH_ROLE.ADMIN
          ? ROUTE_PATHS.HOME
          : ROUTE_PATHS.UNAUTHORIZED,
        {
          replace: true,
        },
      );
    },
    onError: (error: any) => {
      const errorMessage =
        error?.response?.data?.message ||
        (error instanceof Error ? error.message : "Không thể đăng nhập.");
      message.error(errorMessage);
    },
  });

  const refreshSession = async () => {
    const refreshToken =
      auth.refreshToken ?? storageUtil.getString(STORAGE_KEYS.REFRESH_TOKEN);

    if (!refreshToken) {
      return null;
    }

    const session = await authAPI.refreshToken(refreshToken);
    persistSession(session);
    dispatch(setAuthSession(session));

    return session;
  };

  const logout = async () => {
    try {
      await authAPI.logout();
    } catch {
      // Logout ở client vẫn phải hoàn tất kể cả khi access/refresh token đã hết hạn.
    } finally {
      clearSessionStorage();
      dispatch(clearAuthSession());
      navigate(ROUTE_PATHS.LOGIN, { replace: true });
    }
  };

  return {
    accessToken: auth.accessToken,
    user: auth.user,
    isAuthenticated: Boolean(auth.accessToken && auth.user),
    isLoggingIn: loginMutation.isPending,
    login: loginMutation.mutateAsync,
    logout,
    refreshSession,
  };
};
