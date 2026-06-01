import { httpClient } from "../../config";
import { API_URL } from "../../constants";
import type { AppStatus } from "../../interfaces";

export const statusService = {
  async getStatus() {
    const { data } = await httpClient.get<AppStatus>(API_URL.STATUS);

    return data;
  },
};
