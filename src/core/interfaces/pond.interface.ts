import type { ApiPageMeta } from "./common.interface";

export type PondStatus =
  | "ACTIVE"
  | "INACTIVE"
  | "MAINTENANCE"
  | "HARVESTING"
  | "EMPTY";

export type FarmingType =
  | "EXTENSIVE"
  | "SEMI_INTENSIVE"
  | "INTENSIVE"
  | "SUPER_INTENSIVE"
  | "BIODIVERSITY"
  | "OTHER";

export interface Pond {
  id: string;
  code: string;
  name: string;
  description: string | null;
  size: number | null;
  depth: number | null;
  capacity: number | null;
  farmingType: FarmingType | null;
  status: PondStatus;
  farmId: string;
  farmName?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PondListResponse {
  ponds: Pond[];
  total: number;
}

export type PondManagementAlertFilter = "CRITICAL" | "WARNING" | "NORMAL";

export type PondManagementFarmOption = {
  id: string;
  name: string;
};

export type PondManagementItem = Pond & {
  farmName: string;
  currentCrop: {
    id: string;
    startDate: string;
    plannedEndDate: string;
    shrimpQuantity: number | null;
    density: number | null;
    shrimpSize: number | null;
    cultivationDays: number | null;
  } | null;
  cropSpecies?: string;
  cropDensity?: string;
  cultivationDays?: string;
  specimenSize?: string;
  sensorCount: number;
  offlineSensors: number;
  deviceCount: number;
  onlineDevices: number;
  offlineDevices: number;
  errorDevices: number;
  hasCriticalAlert: boolean;
  warningCount: number;
  alertSummary: {
    warning: number;
    critical: number;
  };
  sensorSummary: {
    total: number;
    online: number;
    offline: number;
  };
  deviceSummary: {
    total: number;
    online: number;
    offline: number;
    error: number;
  };
  deviceTypeSummary?: Array<{
    type: string;
    label: string;
    total: number;
    online: number;
    offline: number;
    error: number;
  }>;
};

export type PondManagementStats = {
  totalPonds: number;
  activePonds: number;
  pondsWithActiveCrops: number;
  criticalAlerts: number;
};

export type PondManagementFilters = {
  farms: PondManagementFarmOption[];
};

export type PondManagementList = {
  items: PondManagementItem[];
  ponds: PondManagementItem[];
  total: number;
  stats: PondManagementStats;
  filters: PondManagementFilters;
  meta: ApiPageMeta;
};

export type PondManagementQueryParams = {
  page: number;
  take: number;
  search?: string;
  farmId?: string;
  status?: string;
  alert?: PondManagementAlertFilter;
};

export interface CreatePondDto {
  code: string;
  name: string;
  description?: string | null;
  size?: number | null;
  depth?: number | null;
  capacity?: number | null;
  farmingType?: FarmingType | null;
  status?: PondStatus | null;
  farmId: string;
}

export interface UpdatePondDto {
  code?: string;
  name?: string;
  description?: string | null;
  size?: number | null;
  depth?: number | null;
  capacity?: number | null;
  farmingType?: FarmingType | null;
  status?: PondStatus | null;
}
