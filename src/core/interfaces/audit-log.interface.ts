import type { ApiPageMeta } from "./common.interface";
import type { AuthRole } from "./auth.interface";

export type JsonPrimitive = string | number | boolean | null;

export type JsonValue =
  | JsonPrimitive
  | JsonValue[]
  | { [key: string]: JsonValue };

export type AuditLogUser = {
  id: string;
  email: string;
  name: string;
  roles: AuthRole[];
};

export type AuditLogItem = {
  id: string;
  userId: string | null;
  user: AuditLogUser | null;
  action: string;
  entity: string | null;
  entityId: string | null;
  metadata: JsonValue | null;
  ipAddress: string | null;
  userAgent: string | null;
  createdAt: string;
};

export type AuditLogList = {
  items: AuditLogItem[];
  meta: ApiPageMeta;
  actions: string[];
  entities: string[];
};

export type AuditLogQueryParams = {
  page: number;
  take: number;
  search?: string;
  action?: string;
  entity?: string;
  from?: string;
  to?: string;
};
