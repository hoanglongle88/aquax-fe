import { httpClient } from "@app/core/config/axios.config";
import { API_URL } from "@app/core/constants";
import type {
  CreateFarmPayload,
  FarmCreateResult,
  FarmDetail,
  FarmManagementList,
  FarmManagementQueryParams,
} from "@app/core/interfaces";

const cleanParams = (params: FarmManagementQueryParams) => ({
  page: params.page,
  take: params.take,
  ...(params.search ? { search: params.search } : {}),
  ...(params.region ? { region: params.region } : {}),
  ...(params.isActive !== undefined
    ? { isActive: String(params.isActive) }
    : {}),
  ...(params.ownerId ? { ownerId: params.ownerId } : {}),
});

export const farmAPI = {
  async getFarms(params: FarmManagementQueryParams) {
    const { data } = await httpClient.get<FarmManagementList>(
      API_URL.FARMS.MANAGEMENT,
      {
        params: cleanParams(params),
      },
    );

    return data;
  },

  async create(payload: CreateFarmPayload) {
    const { data } = await httpClient.post<FarmCreateResult>(
      API_URL.FARMS.BASE,
      payload,
    );

    return data;
  },

  async getById(id: string) {
    const { data } = await httpClient.get<FarmDetail>(
      `${API_URL.FARMS.BASE}/${id}`,
    );

    return data;
  },

  async update(id: string, payload: Partial<CreateFarmPayload>) {
    const { data } = await httpClient.put<FarmCreateResult>(
      `${API_URL.FARMS.BASE}/${id}`,
      payload,
    );

    return data;
  },
};
