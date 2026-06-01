import { useEffect, useMemo, useState } from "react";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueries,
  useQueryClient,
} from "@tanstack/react-query";
import { message } from "antd";
import { QUERY_KEYS } from "@app/core/constants";
import type {
  AuditLogQueryParams,
  AuthRole,
  CreatedUser,
  CreateUserPayload,
  DeleteUserResult,
  SyncTechnicianScopeInput,
  UpdateUserPayload,
  UserDetail,
  UserManagementQueryParams,
} from "@app/core/interfaces";
import { userAPI } from "@app/core/services";

interface UseCreateUserMutationOptions {
  onSuccess?: (user: CreatedUser) => void;
}

interface UseUpdateUserMutationOptions {
  onSuccess?: (user: UserDetail) => void;
}

const SEARCH_DEBOUNCE_MS = 350;
const AUDIT_LOGS_QUERY_KEY = "audit-logs";

const useDebouncedValue = (value: string, delay: number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => window.clearTimeout(timeoutId);
  }, [delay, value]);

  return debouncedValue;
};

const toStartOfDayIso = (date: string) =>
  new Date(`${date}T00:00:00.000`).toISOString();

const toEndOfDayIso = (date: string) =>
  new Date(`${date}T23:59:59.999`).toISOString();

export const useUserManagementSummaryQuery = () =>
  useQuery({
    queryKey: QUERY_KEYS.USER_MANAGEMENT.SUMMARY,
    queryFn: userAPI.getSummary,
  });

export const useUserByIdQuery = (id?: string) =>
  useQuery({
    queryKey: QUERY_KEYS.USER_MANAGEMENT.DETAIL(id ?? ""),
    queryFn: () => userAPI.getById(id as string),
    enabled: Boolean(id),
  });

export const useTechnicianAssignmentPage = () => {
  const summaryQuery = useUserManagementSummaryQuery();
  const techniciansQuery = useQuery({
    queryKey: ["user-management", "technicians"] as const,
    queryFn: userAPI.getTechnicians,
  });
  const technicianDetailsQueries = useQueries({
    queries: (techniciansQuery.data ?? []).map((technician) => ({
      queryKey: QUERY_KEYS.USER_MANAGEMENT.DETAIL(technician.id),
      queryFn: () => userAPI.getById(technician.id),
      enabled: techniciansQuery.isSuccess,
      staleTime: 15_000,
    })),
  });

  return {
    summaryQuery,
    techniciansQuery,
    technicianDetailsQueries,
  };
};

export const useCreateUserMutation = (
  options?: UseCreateUserMutationOptions,
) => {
  const queryClient = useQueryClient();

  return useMutation<CreatedUser, Error, CreateUserPayload>({
    mutationFn: userAPI.create,
    onSuccess: (user) => {
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.USER_MANAGEMENT.ROOT,
      });
      message.success("Tạo user thành công.");
      options?.onSuccess?.(user);
    },
    onError: (error) => {
      message.error(error.message || "Không thể tạo user.");
    },
  });
};

export const useUpdateUserMutation = (
  userId: string,
  options?: UseUpdateUserMutationOptions,
) => {
  const queryClient = useQueryClient();

  return useMutation<UserDetail, Error, UpdateUserPayload>({
    mutationFn: (payload) => userAPI.update(userId, payload),
    onSuccess: (user) => {
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.USER_MANAGEMENT.ROOT,
      });
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.USER_MANAGEMENT.DETAIL(userId),
      });
      message.success("Cập nhật user thành công.");
      options?.onSuccess?.(user);
    },
    onError: (error) => {
      message.error(error.message || "Không thể cập nhật user.");
    },
  });
};

export const useSyncTechnicianScopesMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<UserDetail[], Error, SyncTechnicianScopeInput[]>({
    mutationFn: userAPI.syncTechnicianAssignments,
    onSuccess: (users) => {
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.USER_MANAGEMENT.ROOT,
      });
      users.forEach((user) => {
        void queryClient.invalidateQueries({
          queryKey: QUERY_KEYS.USER_MANAGEMENT.DETAIL(user.id),
        });
      });
      message.success("Đồng bộ phân quyền thành công.");
    },
    onError: (error) => {
      message.error(error.message || "Không thể đồng bộ phân quyền.");
    },
  });
};

export const useDeleteUserMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<DeleteUserResult, Error, string>({
    mutationFn: userAPI.delete,
    onSuccess: (result) => {
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.USER_MANAGEMENT.ROOT,
      });
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.USER_MANAGEMENT.DETAIL(result.deletedUserId),
      });
      message.success("Xóa user thành công.");
    },
    onError: (error) => {
      message.error(error.message || "Không thể xóa user.");
    },
  });
};

export const useUserManagementPage = () => {
  const [page, setPage] = useState(1);
  const [take, setTake] = useState(10);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<AuthRole | undefined>();
  const [isActive, setIsActive] = useState<boolean | undefined>();
  const [farmId, setFarmId] = useState<string | undefined>();
  const debouncedSearch = useDebouncedValue(search, SEARCH_DEBOUNCE_MS);

  const params = useMemo<UserManagementQueryParams>(
    () => ({
      page,
      take,
      search: debouncedSearch.trim() || undefined,
      role,
      isActive,
      farmId,
    }),
    [debouncedSearch, farmId, isActive, page, role, take],
  );

  const summaryQuery = useUserManagementSummaryQuery();

  const usersQuery = useQuery({
    queryKey: QUERY_KEYS.USER_MANAGEMENT.USERS(params),
    queryFn: () => userAPI.getUsers(params),
    placeholderData: keepPreviousData,
  });

  const resetToFirstPage = () => setPage(1);

  return {
    page,
    take,
    search,
    role,
    isActive,
    farmId,
    params,
    usersQuery,
    summaryQuery,
    setSearch: (value: string) => {
      setSearch(value);
      resetToFirstPage();
    },
    setRole: (value: AuthRole | undefined) => {
      setRole(value);
      resetToFirstPage();
    },
    setIsActive: (value: boolean | undefined) => {
      setIsActive(value);
      resetToFirstPage();
    },
    setFarmId: (value: string | undefined) => {
      setFarmId(value);
      resetToFirstPage();
    },
    setPagination: (nextPage: number, nextTake: number) => {
      setPage(nextPage);
      setTake(nextTake);
    },
  };
};

export const useAuditLogs = (enabled: boolean) => {
  const [page, setPage] = useState(1);
  const [take, setTake] = useState(10);
  const [search, setSearch] = useState("");
  const [action, setAction] = useState<string | undefined>();
  const [entity, setEntity] = useState<string | undefined>();
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const debouncedSearch = useDebouncedValue(search, SEARCH_DEBOUNCE_MS);

  const params = useMemo<AuditLogQueryParams>(
    () => ({
      page,
      take,
      search: debouncedSearch.trim() || undefined,
      action,
      entity,
      from: fromDate ? toStartOfDayIso(fromDate) : undefined,
      to: toDate ? toEndOfDayIso(toDate) : undefined,
    }),
    [action, debouncedSearch, entity, fromDate, page, take, toDate],
  );

  const auditLogsQuery = useQuery({
    queryKey: [AUDIT_LOGS_QUERY_KEY, params],
    queryFn: () => userAPI.getAuditLogs(params),
    enabled,
    placeholderData: keepPreviousData,
  });

  const resetToFirstPage = () => setPage(1);

  const clearFilters = () => {
    setSearch("");
    setAction(undefined);
    setEntity(undefined);
    setFromDate("");
    setToDate("");
    resetToFirstPage();
  };

  return {
    page,
    take,
    search,
    action,
    entity,
    fromDate,
    toDate,
    params,
    auditLogsQuery,
    setSearch: (value: string) => {
      setSearch(value);
      resetToFirstPage();
    },
    setAction: (value: string | undefined) => {
      setAction(value);
      resetToFirstPage();
    },
    setEntity: (value: string | undefined) => {
      setEntity(value);
      resetToFirstPage();
    },
    setFromDate: (value: string) => {
      setFromDate(value);
      resetToFirstPage();
    },
    setToDate: (value: string) => {
      setToDate(value);
      resetToFirstPage();
    },
    setPagination: (nextPage: number, nextTake: number) => {
      setPage(nextPage);
      setTake(nextTake);
    },
    clearFilters,
  };
};
