import type { ApiPageMeta } from "./common.interface";
import type { AuthRole } from "./auth.interface";

export type FarmOwnerOption = {
  id: string;
  fullName: string;
  email: string;
};

export type FarmManagementItem = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  location: string | null;
  region: string | null;
  areaSize: number | null;
  isActive: boolean;
  owner: FarmOwnerOption;
  pondSummary: {
    total: number;
    active: number;
  };
  alertSummary: {
    warning: number;
    critical: number;
  };
  ticketSummary: {
    total: number;
    overdue: number;
  };
  sensorSummary: {
    total: number;
    online: number;
    offline: number;
  };
  createdAt: string;
  updatedAt: string;
};

export type FarmManagementStats = {
  totalFarms: number;
  activeFarms: number;
  totalPonds: number;
  criticalAlerts: number;
};

export type FarmManagementFilters = {
  regions: string[];
  owners: FarmOwnerOption[];
};

export type FarmManagementList = {
  items: FarmManagementItem[];
  stats: FarmManagementStats;
  filters: FarmManagementFilters;
  meta: ApiPageMeta;
};

export type FarmManagementQueryParams = {
  page: number;
  take: number;
  search?: string;
  region?: string;
  isActive?: boolean;
  ownerId?: string;
};

export type FarmCreateResult = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  location: string | null;
  region: string | null;
  areaSize: number | null;
  isActive: boolean;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
};

export type FarmDetailOwner = FarmOwnerOption & {
  phone: string | null;
};

export type FarmDetailPondHealthStatus = "normal" | "warning" | "critical";

export type FarmDetailPond = {
  id: string;
  code: string;
  name: string;
  description: string | null;
  size: number | null;
  depth: number | null;
  capacity: number | null;
  farmingType: string | null;
  status: string;
  healthStatus: FarmDetailPondHealthStatus;
  alertSummary: {
    warning: number;
    critical: number;
  };
  sensorSummary: {
    total: number;
    online: number;
    offline: number;
  };
  currentCropLabel: string;
  createdAt: string;
  updatedAt: string;
};

export type FarmDetailTechnician = {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  roles: AuthRole[];
  assignedAt: string;
};

export type FarmDetailReport = {
  id: string;
  title: string;
  createdAt: string;
};

export type FarmDetailHistoryItem = {
  id: string;
  action: string;
  entity: string | null;
  entityId: string | null;
  user: {
    id: string;
    fullName: string;
    email: string;
  } | null;
  createdAt: string;
};

export type FarmDetail = FarmCreateResult & {
  owner: FarmDetailOwner;
  summary: {
    totalPonds: number;
    activePonds: number;
    technicianCount: number;
    reportCount: number;
    historyCount: number;
  };
  ponds: FarmDetailPond[];
  technicians: FarmDetailTechnician[];
  reports: FarmDetailReport[];
  history: FarmDetailHistoryItem[];
};

export type CreateFarmPayload = {
  code: string;
  name: string;
  ownerId: string;
  description?: string;
  location?: string;
  region?: string;
  areaSize?: number;
};

export type UpdateFarmPayload = {
  code?: string;
  name?: string;
  description?: string;
  location?: string;
  region?: string;
  areaSize?: number;
  isActive?: boolean;
};

export type CreateFarmFormValues = {
  name: string;
  code: string;
  isActive: boolean;
  region: string;
  areaSize: number | null;
  location: string;
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  description: string;
};
