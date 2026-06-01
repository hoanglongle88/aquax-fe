import { httpClient } from "@app/core/config/axios.config";
import { API_URL } from "@app/core/constants";
import type {
  ActiveCrop,
  CreateCropDto,
  Crop,
  CropListResponse,
  UpdateCropDto,
} from "@app/core/interfaces/crop.interface";

export const cropAPI = {
  async create(payload: CreateCropDto): Promise<Crop> {
    const { data } = await httpClient.post<Crop>(API_URL.CROPS.BASE, payload);

    return data;
  },

  async listByPond(pondId: string): Promise<CropListResponse> {
    const { data } = await httpClient.get<CropListResponse>(
      API_URL.CROPS.BASE,
      {
        params: { pondId },
      },
    );

    return data;
  },

  async getActiveByPond(pondId: string): Promise<ActiveCrop> {
    const { data } = await httpClient.get<ActiveCrop>(
      API_URL.CROPS.activeByPond(pondId),
    );

    return data;
  },

  async update(id: string, payload: UpdateCropDto): Promise<Crop> {
    const { data } = await httpClient.put<Crop>(
      `${API_URL.CROPS.BASE}/${id}`,
      payload,
    );

    return data;
  },

  async close(id: string): Promise<Crop> {
    const { data } = await httpClient.post<Crop>(
      `${API_URL.CROPS.BASE}/${id}/close`,
    );

    return data;
  },
};
