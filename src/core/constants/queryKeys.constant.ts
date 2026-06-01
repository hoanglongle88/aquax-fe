import type {
  FarmManagementQueryParams,
  PondManagementQueryParams,
  UserManagementQueryParams,
} from "@app/core/interfaces";

export const QUERY_KEYS = {
  USER_MANAGEMENT: {
    ROOT: ["user-management"] as const,
    SUMMARY: ["user-management", "summary"] as const,
    DETAIL: (id: string) => ["user-management", "detail", id] as const,
    USERS: (params: UserManagementQueryParams) =>
      ["user-management", "users", params] as const,
  },
  FARM_MANAGEMENT: {
    ROOT: ["farm-management"] as const,
    OWNERS: ["farm-management", "owners"] as const,
    DETAIL: (id: string) => ["farm-management", "detail", id] as const,
    FARMS: (params: FarmManagementQueryParams) =>
      ["farm-management", "farms", params] as const,
  },
  POND_MANAGEMENT: {
    ROOT: ["pond-management"] as const,
    DETAIL: (id: string) => ["pond-management", "detail", id] as const,
    PONDS: (farmId: string) => ["pond-management", "ponds", farmId] as const,
    MANAGEMENT: (params: PondManagementQueryParams) =>
      ["pond-management", "management", params] as const,
  },
  CROP_MANAGEMENT: {
    ROOT: ["crop-management"] as const,
    LIST_BY_POND: (pondId: string) =>
      ["crop-management", "list", pondId] as const,
    ACTIVE_BY_POND: (pondId: string) =>
      ["crop-management", "active", pondId] as const,
  },
} as const;
