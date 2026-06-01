import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import { QUERY_KEYS } from "@app/core/constants";
import type { ActiveCrop, CreateCropDto, Crop } from "@app/core/interfaces";
import { cropAPI } from "@app/core/services";

interface UseCreateCropMutationOptions {
  onSuccess?: (crop: Crop) => void;
}

export const useActiveCropQuery = (pondId?: string) =>
  useQuery<ActiveCrop>({
    queryKey: QUERY_KEYS.CROP_MANAGEMENT.ACTIVE_BY_POND(pondId ?? ""),
    queryFn: () => cropAPI.getActiveByPond(pondId ?? ""),
    enabled: Boolean(pondId),
    retry: false,
  });

export const useCreateCropMutation = (
  options?: UseCreateCropMutationOptions,
) => {
  const queryClient = useQueryClient();

  return useMutation<Crop, Error, CreateCropDto>({
    mutationFn: (payload) => cropAPI.create(payload),
    onSuccess: (crop) => {
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.POND_MANAGEMENT.ROOT,
        exact: false,
      });
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.POND_MANAGEMENT.DETAIL(crop.pondId),
      });
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.CROP_MANAGEMENT.ACTIVE_BY_POND(crop.pondId),
      });
      void queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.CROP_MANAGEMENT.LIST_BY_POND(crop.pondId),
      });
      message.success("Tạo vụ nuôi thành công.");
      options?.onSuccess?.(crop);
    },
    onError: (error) => {
      message.error(error.message || "Không thể tạo vụ nuôi.");
    },
  });
};
