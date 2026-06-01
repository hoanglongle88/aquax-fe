import { Card, Input, Select } from "antd";
import { Search } from "lucide-react";
import { useMemo } from "react";
import {
  filterControlClassName,
  selectControlClassName,
} from "@app/core/constants";
import type { PondManagementAlertFilter } from "@app/core/interfaces";
import { cn } from "@app/core/libs";

interface PondManagementControlsProps {
  search: string;
  farmId?: string;
  status?: string;
  alert?: PondManagementAlertFilter;
  farms: Array<{ id: string; name: string }>;
  onSearchChange: (value: string) => void;
  onFarmChange: (value: string | undefined) => void;
  onStatusChange: (value: string | undefined) => void;
  onAlertChange: (value: PondManagementAlertFilter | undefined) => void;
}

const PondManagementControls = ({
  search,
  farmId,
  status,
  alert,
  farms,
  onSearchChange,
  onFarmChange,
  onStatusChange,
  onAlertChange,
}: PondManagementControlsProps) => {
  const farmOptions = useMemo(
    () => farms.map((farm) => ({ label: farm.name, value: farm.id })),
    [farms],
  );

  const statusOptions = useMemo(
    () => [
      { label: "Hoạt động", value: "ACTIVE" },
      { label: "Không hoạt động", value: "INACTIVE" },
      { label: "Bảo trì", value: "MAINTENANCE" },
      { label: "Thu hoạch", value: "HARVESTING" },
      { label: "Trống", value: "EMPTY" },
    ],
    [],
  );

  const alertOptions = useMemo(
    () => [
      { label: "Nghiêm trọng", value: "CRITICAL" },
      { label: "Cảnh báo", value: "WARNING" },
      { label: "Bình thường", value: "NORMAL" },
    ],
    [],
  );

  return (
    <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
      <div className="grid min-w-0 gap-4 lg:grid-cols-2 2xl:grid-cols-4">
        <Input
          size="large"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          prefix={<Search className="mr-2 h-6 w-6 text-slate-600" />}
          placeholder="Tìm theo mã pond, tên..."
          className={cn(
            filterControlClassName,
            "px-4 [&_.ant-input]:h-full! [&_.ant-input]:bg-transparent! [&_.ant-input]:text-[16px]! [&_.ant-input::placeholder]:text-slate-400!",
          )}
        />
        <Select<string>
          allowClear
          value={farmId}
          onChange={onFarmChange}
          placeholder="Tất cả farms"
          options={farmOptions}
          className={selectControlClassName}
        />
        <Select<string>
          allowClear
          value={status}
          onChange={onStatusChange}
          placeholder="Tất cả trạng thái"
          options={statusOptions}
          className={selectControlClassName}
        />
        <Select<PondManagementAlertFilter>
          allowClear
          value={alert}
          onChange={onAlertChange}
          placeholder="Tất cả cảnh báo"
          options={alertOptions}
          className={selectControlClassName}
        />
      </div>
    </Card>
  );
};

export default PondManagementControls;
