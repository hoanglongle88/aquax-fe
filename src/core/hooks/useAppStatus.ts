import { useQuery } from "@tanstack/react-query";
import { statusService } from "../services";

export function useAppStatus() {
  return useQuery({
    queryKey: ["app-status"],
    queryFn: statusService.getStatus,
  });
}
