import axios from "axios";
import { httpClient } from "@app/core/config/axios.config";
import { API_URL } from "@app/core/constants";
import type {
  ApiResponse,
  AuditLogList,
  AuditLogQueryParams,
  CreatedUser,
  CreateUserPayload,
  DeleteUserResult,
  SyncTechnicianScopeInput,
  SyncTechnicianScopePayload,
  UpdateUserPayload,
  UserDetail,
  UserManagementItem,
  UserManagementList,
  UserManagementQueryParams,
  UserManagementSummary,
} from "@app/core/interfaces";

const cleanUserParams = (params: UserManagementQueryParams) => ({
  page: params.page,
  take: params.take,
  ...(params.search ? { search: params.search } : {}),
  ...(params.role ? { role: params.role } : {}),
  ...(params.isActive !== undefined ? { isActive: params.isActive } : {}),
  ...(params.farmId ? { farmId: params.farmId } : {}),
});

const cleanAuditLogParams = (params: AuditLogQueryParams) => ({
  page: params.page,
  take: params.take,
  ...(params.search ? { search: params.search } : {}),
  ...(params.action ? { action: params.action } : {}),
  ...(params.entity ? { entity: params.entity } : {}),
  ...(params.from ? { from: params.from } : {}),
  ...(params.to ? { to: params.to } : {}),
});

const getApiErrorMessage = (error: unknown) => {
  if (axios.isAxiosError<ApiResponse<unknown>>(error)) {
    return error.response?.data?.message ?? error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Không thể xử lý yêu cầu.";
};

export const userAPI = {
  async getSummary() {
    const { data } = await httpClient.get<ApiResponse<UserManagementSummary>>(
      API_URL.USERS.SUMMARY,
    );

    return data.data;
  },

  async getUsers(params: UserManagementQueryParams) {
    const { data } = await httpClient.get<ApiResponse<UserManagementList>>(
      API_URL.USERS.BASE,
      {
        params: cleanUserParams(params),
      },
    );

    return data.data;
  },

  async getTechnicians() {
    const { data } = await httpClient.get<ApiResponse<UserManagementList>>(
      API_URL.USERS.BASE,
      {
        params: cleanUserParams({
          page: 1,
          take: 100,
          role: "TECHNICIAN",
        }),
      },
    );

    return data.data.items as UserManagementItem[];
  },

  async create(payload: CreateUserPayload) {
    try {
      const { data } = await httpClient.post<ApiResponse<CreatedUser>>(
        API_URL.USERS.BASE,
        payload,
      );

      return data.data;
    } catch (error) {
      throw new Error(getApiErrorMessage(error), { cause: error });
    }
  },

  async getById(id: string) {
    const { data } = await httpClient.get<ApiResponse<UserDetail>>(
      `${API_URL.USERS.BASE}/${id}`,
    );

    return data.data;
  },

  async update(id: string, payload: UpdateUserPayload) {
    try {
      const { data } = await httpClient.put<ApiResponse<UserDetail>>(
        `${API_URL.USERS.BASE}/${id}`,
        payload,
      );

      return data.data;
    } catch (error) {
      throw new Error(getApiErrorMessage(error), { cause: error });
    }
  },

  async syncTechnicianScope(id: string, payload: SyncTechnicianScopePayload) {
    try {
      const { data } = await httpClient.put<ApiResponse<UserDetail>>(
        `${API_URL.USERS.BASE}/${id}`,
        payload,
      );

      return data.data;
    } catch (error) {
      throw new Error(getApiErrorMessage(error), { cause: error });
    }
  },

  async syncTechnicianAssignments(assignments: SyncTechnicianScopeInput[]) {
    try {
      const { data } = await httpClient.put<ApiResponse<UserDetail[]>>(
        API_URL.USERS.TECHNICIAN_ASSIGNMENTS_SYNC,
        { assignments },
      );

      return data.data;
    } catch (error) {
      throw new Error(getApiErrorMessage(error), { cause: error });
    }
  },

  async delete(id: string) {
    try {
      const { data } = await httpClient.delete<ApiResponse<DeleteUserResult>>(
        `${API_URL.USERS.BASE}/${id}`,
      );

      return data.data;
    } catch (error) {
      throw new Error(getApiErrorMessage(error), { cause: error });
    }
  },

  async getAuditLogs(params: AuditLogQueryParams) {
    const { data } = await httpClient.get<ApiResponse<AuditLogList>>(
      API_URL.USERS.AUDIT_LOGS,
      {
        params: cleanAuditLogParams(params),
      },
    );

    return data.data;
  },
};
