export const AUTH_ROLE = {
  ADMIN: "ADMIN",
  MANAGER: "MANAGER",
  TECHNICIAN: "TECHNICIAN",
  VIEWER: "VIEWER",
} as const;

export type AuthRole = (typeof AUTH_ROLE)[keyof typeof AUTH_ROLE];

export const AUTH_PERMISSION = {
  DATA_READ: "DATA_READ",
  DATA_WRITE: "DATA_WRITE",
  DATA_DELETE: "DATA_DELETE",
  USER_MANAGE: "USER_MANAGE",
  REPORT_READ: "REPORT_READ",
  DATA_EXPORT: "DATA_EXPORT",
} as const;

export type AuthPermission =
  (typeof AUTH_PERMISSION)[keyof typeof AUTH_PERMISSION];

export type Credentials = {
  email: string;
  password: string;
};

export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: AuthRole;
  permissions?: AuthPermission[];
};

export type AuthSession = {
  accessToken: string;
  refreshToken: string;
  expiresAt: string;
  user: AuthUser;
};
