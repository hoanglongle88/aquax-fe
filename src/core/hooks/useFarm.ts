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
  CreateFarmPayload,
  FarmCreateResult,
  FarmManagementQueryParams,
  UpdateFarmPayload,
} from "@app/core/interfaces";
import { farmAPI, userAPI } from "@app/core/services";

const SEARCH_DEBOUNCE_MS = 350;

interface UseCreateFarmMutationOptions {
  onSuccess?: (farm: FarmCreateResult) => void;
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

export const useFarmManagementPage = () => {
  const [page, setPage] = useState(1);
  const [take, setTake] = useState(10);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState<string | undefined>();
  const [isActive, setIsActive] = useState<boolean | undefined>();
  const [ownerId, setOwnerId] = useState<string | undefined>();
  const debouncedSearch = useDebouncedValue(search, SEARCH_DEBOUNCE_MS);

  const params = useMemo<FarmManagementQueryParams>(
    () => ({
      page,
      take,
      search: debouncedSearch.trim() || undefined,
      region,
      isActive,
      ownerId,
    }),
    [debouncedSearch, isActive, ownerId, page, region, take],
  );

  const farmsQuery = useQuery({
    queryKey: QUERY_KEYS.FARM_MANAGEMENT.FARMS(params),
    queryFn: () => farmAPI.getFarms(params),
    placeholderData: keepPreviousData,
  });

  const resetToFirstPage = () => setPage(1);

  return {
    page,
    take,
    search,
    region,
    isActive,
    ownerId,
    params,
    farmsQuery,
    setSearch: (value: string) => {
      setSearch(value);
      resetToFirstPage();
    },
    setRegion: (value: string | undefined) => {
      setRegion(value);
      resetToFirstPage();
    },
    setIsActive: (value: boolean | undefined) => {
      setIsActive(value);
      resetToFirstPage();
    },
    setOwnerId: (value: string | undefined) => {
      setOwnerId(value);
      resetToFirstPage();
    },
    setPagination: (nextPage: number, nextTake: number) => {
      setPage(nextPage);
      setTake(nextTake);
    },
  };
};

export const useFarmOwnerOptionsQuery = () =>
  useQuery({
    queryKey: QUERY_KEYS.FARM_MANAGEMENT.OWNERS,
    queryFn: () =>
      userAPI.getUsers({
        page: 1,
        take: 100,
        isActive: true,
      }),
    staleTime: 60_000,
  });

export const useFarmDetailQuery = (id?: string) =>
  useQuery({
    queryKey: QUERY_KEYS.FARM_MANAGEMENT.DETAIL(id ?? ""),
    queryFn: () => farmAPI.getById(id ?? ""),
    enabled: Boolean(id),
  });

export const useCreateFarmMutation = (
  options?: UseCreateFarmMutationOptions,
) => {
  const queryClient = useQueryClient();

  return useMutation<FarmCreateResult, Error, CreateFarmPayload>({
    mutationFn: farmAPI.create,
    onSuccess: (farm) => {
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.FARM_MANAGEMENT.ROOT,
      });
      message.success("Tạo farm thành công.");
      options?.onSuccess?.(farm);
    },
    onError: (error) => {
      message.error(error.message || "Không thể tạo farm.");
    },
  });
};

export const useFarmOptionsQuery = () =>
  useQuery({
    queryKey: QUERY_KEYS.FARM_MANAGEMENT.FARMS({
      page: 1,
      take: 100,
    }),
    queryFn: () => farmAPI.getFarms({ page: 1, take: 100 }),
    staleTime: 60_000,
  });

interface UseUpdateFarmMutationOptions {
  onSuccess?: (farm: FarmCreateResult) => void;
}

export const useUpdateFarmMutation = (
  id: string,
  options?: UseUpdateFarmMutationOptions,
) => {
  const queryClient = useQueryClient();

  return useMutation<FarmCreateResult, Error, UpdateFarmPayload>({
    mutationFn: (payload) => farmAPI.update(id, payload),
    onSuccess: (farm) => {
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.FARM_MANAGEMENT.ROOT,
      });
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.FARM_MANAGEMENT.DETAIL(id),
      });
      message.success("Cập nhật farm thành công.");
      options?.onSuccess?.(farm);
    },
    onError: (error) => {
      message.error(error.message || "Không thể cập nhật farm.");
    },
  });
};
