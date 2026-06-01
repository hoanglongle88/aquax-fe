import { Empty, Pagination, Spin } from "antd";
import type { ApiPageMeta, FarmManagementItem } from "@app/core/interfaces";
import FarmCard from "./FarmCard";

interface FarmListProps {
  farms: FarmManagementItem[];
  meta?: ApiPageMeta;
  page: number;
  take: number;
  isLoading: boolean;
  isUpdating: boolean;
  onPaginationChange: (page: number, take: number) => void;
}

const FarmList = ({
  farms,
  meta,
  page,
  take,
  isLoading,
  isUpdating,
  onPaginationChange,
}: FarmListProps) => {
  if (isLoading) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  if (farms.length === 0) {
    return (
      <div className="rounded-lg bg-white py-16 shadow-(--aquax-shadow-card)">
        <Empty description="Không có farm phù hợp" />
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {isUpdating ? (
        <div className="rounded-lg bg-[#f5faf8] px-6 py-2 text-sm font-semibold text-(--primary)">
          Đang cập nhật dữ liệu...
        </div>
      ) : null}

      <div className="grid min-w-0 gap-5 xl:grid-cols-2">
        {farms.map((farm) => (
          <FarmCard key={farm.id} farm={farm} />
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-lg bg-white px-6 py-4 shadow-(--aquax-shadow-card) sm:flex-row sm:items-center sm:justify-between">
        <div className="text-sm text-slate-600">
          Tổng {meta?.itemCount ?? 0} farms
        </div>
        <Pagination
          current={page}
          pageSize={take}
          total={meta?.itemCount ?? 0}
          showSizeChanger
          pageSizeOptions={[4, 8, 12, 20]}
          onChange={onPaginationChange}
        />
      </div>
    </div>
  );
};

export default FarmList;
