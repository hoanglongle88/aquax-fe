import { useEffect, useMemo, useState } from "react";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { message } from "antd";
import { QUERY_KEYS } from "@app/core/constants";
import type {
  CreatePondDto,
  Pond,
  PondManagementAlertFilter,
  PondManagementQueryParams,
  UpdatePondDto,
} from "@app/core/interfaces/pond.interface";
import { pondAPI } from "@app/core/services";

const SEARCH_DEBOUNCE_MS = 350;

interface UseCreatePondMutationOptions {
  onSuccess?: (pond: Pond) => void;
}
interface UseUpdatePondMutationOptions {
  onSuccess?: (pond: Pond) => void;
}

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

export const usePondManagementPage = () => {
  const [page, setPage] = useState(1);
  const [take, setTake] = useState(10);
  const [search, setSearch] = useState("");
  const [farmId, setFarmId] = useState<string | undefined>();
  const [status, setStatus] = useState<string | undefined>();
  const [alert, setAlert] = useState<PondManagementAlertFilter | undefined>();
  const debouncedSearch = useDebouncedValue(search, SEARCH_DEBOUNCE_MS);

  const params = useMemo<PondManagementQueryParams>(
    () => ({
      page,
      take,
      search: debouncedSearch.trim() || undefined,
      farmId,
      status,
      alert,
    }),
    [alert, debouncedSearch, farmId, page, status, take],
  );

  const pondsQuery = useQuery({
    queryKey: QUERY_KEYS.POND_MANAGEMENT.MANAGEMENT(params),
    queryFn: () => pondAPI.getManagementPonds(params),
    placeholderData: keepPreviousData,
  });

  const resetToFirstPage = () => setPage(1);

  return {
    page,
    take,
    search,
    farmId,
    status,
    alert,
    params,
    pondsQuery,
    setSearch: (value: string) => {
      setSearch(value);
      resetToFirstPage();
    },
    setFarmId: (value: string | undefined) => {
      setFarmId(value);
      resetToFirstPage();
    },
    setStatus: (value: string | undefined) => {
      setStatus(value);
      resetToFirstPage();
    },
    setAlert: (value: PondManagementAlertFilter | undefined) => {
      setAlert(value);
      resetToFirstPage();
    },
    setPagination: (nextPage: number, nextTake: number) => {
      setPage(nextPage);
      setTake(nextTake);
    },
  };
};

export const usePondDetailQuery = (id?: string) =>
  useQuery<Pond>({
    queryKey: QUERY_KEYS.POND_MANAGEMENT.DETAIL(id ?? ""),
    queryFn: () => pondAPI.getById(id ?? ""),
    enabled: Boolean(id),
  });

export const useUpdatePondMutation = (
  id: string,
  options?: UseUpdatePondMutationOptions,
) => {
  const queryClient = useQueryClient();

  return useMutation<Pond, Error, UpdatePondDto>({
    mutationFn: (payload) => pondAPI.update(id, payload),
    onSuccess: (pond) => {
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.POND_MANAGEMENT.ROOT,
        exact: false,
      });
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.POND_MANAGEMENT.PONDS(pond.farmId || ""),
      });
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.POND_MANAGEMENT.DETAIL(id),
      });
      message.success("Cập nhật pond thành công.");
      options?.onSuccess?.(pond);
    },
    onError: (error) => {
      message.error(error.message || "Không thể cập nhật pond.");
    },
  });
};

export const useCreatePondMutation = (
  options?: UseCreatePondMutationOptions,
) => {
  const queryClient = useQueryClient();

  return useMutation<Pond, Error, CreatePondDto>({
    mutationFn: (payload) => pondAPI.create(payload),
    onSuccess: (pond) => {
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.POND_MANAGEMENT.ROOT,
        exact: false,
      });
      message.success("Tạo pond thành công.");
      options?.onSuccess?.(pond);
    },
    onError: (error) => {
      message.error(error.message || "Không thể tạo pond.");
    },
  });
};
