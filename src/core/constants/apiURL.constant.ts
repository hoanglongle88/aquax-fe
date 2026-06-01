export const API_URL = {
  AUTH: {
    BASE: "/auth",
    LOGIN: "/auth/login",
    REFRESH: "/auth/refresh",
    LOGOUT: "/auth/logout",
  },
  USERS: {
    BASE: "/users",
    SUMMARY: "/users/summary",
    AUDIT_LOGS: "/users/audit-logs",
    TECHNICIAN_ASSIGNMENTS_SYNC: "/users/technician-assignments/sync",
  },
  FARMS: {
    BASE: "/farms",
    MANAGEMENT: "/farms/management",
  },
  PONDS: {
    BASE: "/ponds",
    MANAGEMENT: "/ponds/management",
  },
  CROPS: {
    BASE: "/crops",
    activeByPond: (pondId: string) => `/crops/active/${pondId}`,
  },
  STATUS: "/status.json",
} as const;
