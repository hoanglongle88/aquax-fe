import { env } from "./env";

export const appConfig = {
  name: env.appName,
  defaultLocale: "vi",
  query: {
    retry: 1,
    staleTime: 60_000,
    refetchOnWindowFocus: false,
  },
  theme: {
    colorPrimary: "#006b5f",
    borderRadius: 8,
  },
} as const;
