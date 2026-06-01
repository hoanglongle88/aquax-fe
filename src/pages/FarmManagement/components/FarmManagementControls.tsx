import { Card, Input, Select } from "antd";
import { Search } from "lucide-react";
import { useMemo } from "react";
import type { FarmOwnerOption } from "@app/core/interfaces";
import {
  cn,
  fromStatusSelectValue,
  toStatusSelectValue,
  type StatusSelectValue,
} from "@app/core/libs";
import {
  filterControlClassName,
  selectControlClassName,
} from "@app/core/constants";

interface FarmManagementControlsProps {
  search: string;
  region?: string;
  isActive?: boolean;
  ownerId?: string;
  regions: string[];
  owners: FarmOwnerOption[];
  onSearchChange: (value: string) => void;
  onRegionChange: (value: string | undefined) => void;
  onStatusChange: (value: boolean | undefined) => void;
  onOwnerChange: (value: string | undefined) => void;
}

const FarmManagementControls = ({
  search,
  region,
  isActive,
  ownerId,
  regions,
  owners,
  onSearchChange,
  onRegionChange,
  onStatusChange,
  onOwnerChange,
}: FarmManagementControlsProps) => {
  const regionOptions = useMemo(
    () => regions.map((value) => ({ label: value, value })),
    [regions],
  );
  const ownerOptions = useMemo(
    () =>
      owners.map((owner) => ({
        label: owner.fullName || owner.email,
        value: owner.id,
      })),
    [owners],
  );

  return (
    <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
      <div className="grid min-w-0 gap-4 lg:grid-cols-2 2xl:grid-cols-4">
        <Input
          size="large"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          prefix={<Search className="mr-2 h-6 w-6 text-slate-600" />}
          placeholder="Tìm theo tên farm, chủ hộ..."
          className={cn(
            filterControlClassName,
            "px-4 [&_.ant-input]:h-full! [&_.ant-input]:bg-transparent! [&_.ant-input]:text-[16px]! [&_.ant-input::placeholder]:text-slate-400!",
          )}
        />
        <Select<string>
          allowClear
          value={region}
          onChange={onRegionChange}
          placeholder="Tất cả khu vực"
          options={regionOptions}
          className={selectControlClassName}
        />
        <Select<StatusSelectValue>
          allowClear
          value={toStatusSelectValue(isActive)}
          onChange={(value) => onStatusChange(fromStatusSelectValue(value))}
          placeholder="Tất cả trạng thái"
          options={[
            { label: "Hoạt động", value: "true" },
            { label: "Bảo trì", value: "false" },
          ]}
          className={selectControlClassName}
        />
        <Select<string>
          allowClear
          value={ownerId}
          onChange={onOwnerChange}
          placeholder="Tất cả chủ hộ"
          options={ownerOptions}
          className={selectControlClassName}
        />
      </div>
    </Card>
  );
};

export default FarmManagementControls;
