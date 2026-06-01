import type { ApiPageMeta } from "./common.interface";
import type { AuthPermission, AuthRole } from "./auth.interface";

export type UserScopeFarm = {
  id: string;
  name: string;
};

export type UserScopePond = {
  id: string;
  name: string;
  farmId: string;
};

export type UserManagementItem = {
  id: string;
  email: string;
  fullName: string;
  name: string;
  phone: string | null;
  roles: AuthRole[];
  permissions: AuthPermission[];
  isActive: boolean;
  lastLoginAt: string | null;
  createdAt: string;
  farms: UserScopeFarm[];
  ponds: UserScopePond[];
};

export type UserManagementList = {
  items: UserManagementItem[];
  meta: ApiPageMeta;
};

export type UserManagementStats = {
  totalUsers: number;
  activeUsers: number;
  technicians: number;
  disabledUsers: number;
};

export type UserManagementFarmOption = {
  id: string;
  name: string;
  ponds: UserScopePond[];
};

export type UserManagementSummary = {
  stats: UserManagementStats;
  farms: UserManagementFarmOption[];
};

export type UserManagementQueryParams = {
  page: number;
  take: number;
  search?: string;
  role?: AuthRole;
  isActive?: boolean;
  farmId?: string;
};

export type CreateUserPayload = {
  email: string;
  password: string;
  fullName: string;
  phone?: string;
  isActive: boolean;
  roles: AuthRole[];
  permissions: AuthPermission[];
  farmIds: string[];
  pondIds: string[];
};

export type CreatedUser = {
  id: string;
  email: string;
  fullName: string;
  phone: string | null;
  isActive: boolean;
  roles: AuthRole[];
  permissions: AuthPermission[];
  farmIds: string[];
  pondIds: string[];
  createdAt: string;
};

export type UserDetail = {
  id: string;
  email: string;
  fullName: string;
  phone: string | null;
  isActive: boolean;
  roles: AuthRole[];
  permissions: AuthPermission[];
  farmIds: string[];
  pondIds: string[];
  createdAt: string;
  updatedAt: string;
};

export type UpdateUserPayload = {
  password?: string;
  fullName?: string;
  phone?: string;
  isActive?: boolean;
  roles?: AuthRole[];
  permissions?: AuthPermission[];
  farmIds?: string[];
  pondIds?: string[];
};

export type SyncTechnicianScopePayload = {
  farmIds: string[];
  pondIds: string[];
};

export type SyncTechnicianScopeInput = SyncTechnicianScopePayload & {
  userId: string;
};

export type DeleteUserResult = {
  success: boolean;
  deletedUserId: string;
};

export type CreateUserFormValues = {
  email: string;
  fullName: string;
  phone: string;
  isActive: boolean;
  role: AuthRole;
  permissions: AuthPermission[];
  farmIds: string[];
  pondIds: string[];
  password: string;
  confirmPassword: string;
};

export type EditUserFormValues = {
  email: string;
  fullName: string;
  phone: string;
  isActive: boolean;
  role: AuthRole;
  permissions: AuthPermission[];
  farmIds: string[];
  pondIds: string[];
};
