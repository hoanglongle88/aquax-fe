import { httpClient } from "@app/core/config/axios.config";
import { API_URL } from "@app/core/constants";
import type {
  CreatePondDto,
  Pond,
  PondListResponse,
  PondManagementList,
  PondManagementQueryParams,
  UpdatePondDto,
} from "@app/core/interfaces/pond.interface";

const cleanManagementParams = (params: PondManagementQueryParams) => ({
  page: params.page,
  take: params.take,
  ...(params.search ? { search: params.search } : {}),
  ...(params.farmId ? { farmId: params.farmId } : {}),
  ...(params.status ? { status: params.status } : {}),
  ...(params.alert ? { alert: params.alert } : {}),
});

export const pondAPI = {
  async getPonds(farmId: string): Promise<PondListResponse> {
    const { data } = await httpClient.get<PondListResponse>(
      API_URL.PONDS.BASE,
      {
        params: { farmId },
      },
    );

    return data;
  },

  async getManagementPonds(
    params: PondManagementQueryParams,
  ): Promise<PondManagementList> {
    const { data } = await httpClient.get<PondManagementList>(
      API_URL.PONDS.MANAGEMENT,
      {
        params: cleanManagementParams(params),
      },
    );

    return data;
  },

  async getById(id: string): Promise<Pond> {
    const { data } = await httpClient.get<Pond>(`${API_URL.PONDS.BASE}/${id}`);

    return data;
  },

  async create(pondData: CreatePondDto): Promise<Pond> {
    const { data } = await httpClient.post<Pond>(API_URL.PONDS.BASE, pondData);

    return data;
  },

  async update(id: string, pondData: UpdatePondDto): Promise<Pond> {
    const { data } = await httpClient.put<Pond>(
      `${API_URL.PONDS.BASE}/${id}`,
      pondData,
    );

    return data;
  },

  async delete(id: string): Promise<void> {
    await httpClient.delete(`${API_URL.PONDS.BASE}/${id}`);
  },
};
