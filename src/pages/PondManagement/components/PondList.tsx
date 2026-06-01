import { Empty, Pagination, Spin } from "antd";
import type { ApiPageMeta, PondManagementItem } from "@app/core/interfaces";
import PondCard from "./PondCard";

interface PondListProps {
  ponds: PondManagementItem[];
  meta?: ApiPageMeta;
  page: number;
  take: number;
  isLoading: boolean;
  isUpdating?: boolean;
  onPaginationChange: (page: number, take: number) => void;
  onCreateCrop?: (pond: PondManagementItem) => void;
}

const PondList = ({
  ponds,
  meta,
  page,
  take,
  isLoading,
  isUpdating = false,
  onPaginationChange,
  onCreateCrop,
}: PondListProps) => {
  if (isLoading) {
    return (
      <div className="flex min-h-80 items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  if (ponds.length === 0) {
    return (
      <div className="rounded-lg bg-white py-16 shadow-(--aquax-shadow-card)">
        <Empty description="Không có pond phù hợp" />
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

      <div className="grid min-w-0 gap-5 xl:grid-cols-2 2xl:grid-cols-3">
        {ponds.map((pond) => (
          <PondCard key={pond.id} pond={pond} onCreateCrop={onCreateCrop} />
        ))}
      </div>

      {meta && meta.itemCount > 0 && (
        <div className="flex flex-col gap-3 rounded-lg bg-white px-6 py-4 shadow-(--aquax-shadow-card) sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-slate-600">
            Tổng {meta.itemCount} ponds
          </div>
          <Pagination
            current={page}
            pageSize={take}
            total={meta.itemCount}
            showSizeChanger
            pageSizeOptions={[4, 8, 12, 20]}
            onChange={onPaginationChange}
          />
        </div>
      )}
    </div>
  );
};

export default PondList;
