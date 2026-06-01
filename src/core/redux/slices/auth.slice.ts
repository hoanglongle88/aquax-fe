import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { STORAGE_KEYS } from "@app/core/constants";
import type { AuthSession, AuthUser } from "@app/core/interfaces";
import { storageUtil } from "@app/core/libs";

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  expiresAt: string | null;
  user: AuthUser | null;
};

const parseStoredUser = () => {
  const rawUser = storageUtil.getString(STORAGE_KEYS.AUTH_USER);

  if (!rawUser) {
    return null;
  }

  try {
    return JSON.parse(rawUser) as AuthUser;
  } catch {
    return null;
  }
};

const initialState: AuthState = {
  accessToken: storageUtil.getString(STORAGE_KEYS.AUTH_TOKEN),
  refreshToken: storageUtil.getString(STORAGE_KEYS.REFRESH_TOKEN),
  expiresAt: null,
  user: parseStoredUser(),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuthSession(state, action: PayloadAction<AuthSession>) {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.expiresAt = action.payload.expiresAt;
      state.user = action.payload.user;
    },
    clearAuthSession(state) {
      state.accessToken = null;
      state.refreshToken = null;
      state.expiresAt = null;
      state.user = null;
    },
  },
});

export const { clearAuthSession, setAuthSession } = authSlice.actions;
export const authReducer = authSlice.reducer;
