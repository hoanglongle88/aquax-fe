import { Button, Card, Input, Select } from "antd";
import { ClipboardList, Search, UserRoundPlus } from "lucide-react";
import { useMemo } from "react";
import {
  AUTH_ROLE,
  type AuthRole,
  type UserManagementFarmOption,
} from "@app/core/interfaces";
import {
  cn,
  fromStatusSelectValue,
  roleLabels,
  toStatusSelectValue,
  type StatusSelectValue,
} from "@app/core/libs";
import {
  filterControlClassName,
  ROUTE_PATHS,
  selectControlClassName,
} from "@app/core/constants";
import { useNavigate } from "react-router-dom";

interface UserManagementControlsProps {
  search: string;
  role?: AuthRole;
  isActive?: boolean;
  farmId?: string;
  farms: UserManagementFarmOption[];
  isLoadingFarms: boolean;
  onSearchChange: (value: string) => void;
  onRoleChange: (value: AuthRole | undefined) => void;
  onStatusChange: (value: boolean | undefined) => void;
  onFarmChange: (value: string | undefined) => void;
  onOpenAuditLog: () => void;
}

const UserManagementControls = ({
  search,
  role,
  isActive,
  farmId,
  farms,
  isLoadingFarms,
  onSearchChange,
  onRoleChange,
  onStatusChange,
  onFarmChange,
  onOpenAuditLog,
}: UserManagementControlsProps) => {
  const navigate = useNavigate();

  const roleOptions = useMemo(
    () =>
      Object.values(AUTH_ROLE).map((value) => ({
        label: roleLabels[value],
        value,
      })),
    [],
  );

  const statusOptions = useMemo(
    () => [
      { label: "Hoạt động", value: "true" },
      { label: "Vô hiệu hóa", value: "false" },
    ],
    [],
  );

  const farmOptions = useMemo(
    () =>
      farms.map((farm) => ({
        label: farm.name,
        value: farm.id,
      })),
    [farms],
  );

  return (
    <Card className="mb-4! min-w-0 rounded-lg border-0 shadow-(--aquax-shadow-card)">
      <div className="grid min-w-0 gap-4 lg:grid-cols-2 2xl:grid-cols-4">
        <Input
          size="large"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          prefix={<Search className="mr-2 h-6 w-6 text-slate-600" />}
          placeholder="Tìm theo tên, email..."
          className={cn(
            filterControlClassName,
            "px-4 [&_.ant-input]:h-full! [&_.ant-input]:bg-transparent! [&_.ant-input]:text-[16px]! [&_.ant-input::placeholder]:text-slate-400!",
          )}
        />
        <Select<AuthRole>
          allowClear
          value={role}
          onChange={(value) => onRoleChange(value)}
          placeholder="Tất cả vai trò"
          options={roleOptions}
          className={selectControlClassName}
        />
        <Select<StatusSelectValue>
          allowClear
          value={toStatusSelectValue(isActive)}
          onChange={(value) => onStatusChange(fromStatusSelectValue(value))}
          placeholder="Tất cả trạng thái"
          options={statusOptions}
          className={selectControlClassName}
        />
        <Select<string>
          allowClear
          value={farmId}
          onChange={(value) => onFarmChange(value)}
          placeholder="Tất cả farms"
          options={farmOptions}
          loading={isLoadingFarms}
          className={selectControlClassName}
        />
      </div>

      <div className="mt-5 flex flex-wrap gap-4">
        <Button
          icon={<UserRoundPlus className="h-4.5 w-4.5" />}
          onClick={() => navigate(ROUTE_PATHS.USERS_ASSIGN_TECHNICIAN)}
          className="h-10 rounded-lg border-(--primary)! px-5 text-[15px] font-bold text-(--primary)!"
        >
          Gán kỹ thuật viên
        </Button>
        <Button
          type="text"
          icon={<ClipboardList className="h-4.5 w-4.5" />}
          onClick={onOpenAuditLog}
          className="h-10 px-3 text-[15px] font-bold text-(--primary)!"
        >
          Audit Log
        </Button>
      </div>
    </Card>
  );
};

export default UserManagementControls;
