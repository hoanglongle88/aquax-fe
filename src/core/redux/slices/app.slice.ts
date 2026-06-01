import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { appConfig } from "../../config/app.config";

type AppState = {
  locale: string;
};

const initialState: AppState = {
  locale: appConfig.defaultLocale,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setLocale(state, action: PayloadAction<string>) {
      state.locale = action.payload;
    },
  },
});

export const { setLocale } = appSlice.actions;
export const appReducer = appSlice.reducer;
