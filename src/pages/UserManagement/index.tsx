import { Button, Space, Tag, Tooltip } from "antd";
import type { ColumnsType } from "antd/es/table";
import { Edit, UserX } from "lucide-react";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AquaTable, StatsGrid, type StatsGridItem } from "@app/core/components";
import { ROUTE_PATHS } from "@app/core/constants";
import { useUserManagementPage } from "@app/core/hooks";
import {
  AUTH_ROLE,
  type AuthRole,
  type UserManagementItem,
} from "@app/core/interfaces";
import {
  cn,
  formatUserLastLogin,
  roleClassNames,
  roleLabels,
} from "@app/core/libs";
import {
  AuditLog,
  DeleteUserModal,
  UserManagementControls,
  UserManagementHeader,
  UserScopeCell,
} from "./components";

const UserManagement = () => {
  const navigate = useNavigate();
  const [isAuditLogOpen, setIsAuditLogOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<UserManagementItem | null>(
    null,
  );
  const {
    page,
    take,
    search,
    role,
    isActive,
    farmId,
    usersQuery,
    summaryQuery,
    setSearch,
    setRole,
    setIsActive,
    setFarmId,
    setPagination,
  } = useUserManagementPage();

  const users = usersQuery.data?.items ?? [];
  const stats = summaryQuery.data?.stats;
  const isUpdatingUsers = usersQuery.isFetching && !usersQuery.isLoading;
  const statsItems: StatsGridItem[] = [
    { label: "TỔNG USERS", value: stats?.totalUsers ?? 0 },
    {
      label: "ĐANG HOẠT ĐỘNG",
      value: stats?.activeUsers ?? 0,
      tone: "primary",
    },
    {
      label: "KỸ THUẬT VIÊN",
      value: stats?.technicians ?? 0,
      tone: "warning",
    },
    {
      label: "BỊ VÔ HIỆU HÓA",
      value: stats?.disabledUsers ?? 0,
      tone: "danger",
    },
  ];
  const columns = useMemo<ColumnsType<UserManagementItem>>(
    () => [
      {
        title: "USER",
        dataIndex: "name",
        key: "user",
        width: 230,
        render: (_, user) => (
          <div className="min-w-0">
            <div className="truncate text-[15px] font-bold text-slate-950 xl:text-[16px]">
              {user.name || user.email}
            </div>
            <div className="truncate text-[14px] text-slate-600 xl:text-[15px]">
              {user.email}
            </div>
            {user.phone ? (
              <div className="truncate text-[14px] text-slate-600 xl:text-[15px]">
                {user.phone}
              </div>
            ) : null}
          </div>
        ),
      },
      {
        title: "VAI TRÒ",
        dataIndex: "roles",
        key: "roles",
        width: 130,
        render: (roles: AuthRole[]) => {
          const primaryRole = roles[0] ?? AUTH_ROLE.VIEWER;

          return (
            <Tag
              className={cn(
                "m-0 rounded-full px-3 py-1 text-[13px] font-bold xl:px-4 xl:py-1.5 xl:text-[15px]",
                roleClassNames[primaryRole],
              )}
            >
              {roleLabels[primaryRole]}
            </Tag>
          );
        },
      },
      {
        title: "PHẠM VI ĐƯỢC GÁN",
        key: "scope",
        width: 330,
        render: (_, user) => <UserScopeCell user={user} />,
      },
      {
        title: "TRẠNG THÁI",
        dataIndex: "isActive",
        key: "status",
        width: 140,
        render: (isActive: boolean) => (
          <Tag
            className={cn(
              "m-0 rounded-full px-3 py-1 text-[13px] font-bold xl:px-4 xl:py-1.5 xl:text-[15px]",
              isActive
                ? "border-(--primary)! bg-[#e8f7f4]! text-(--primary)!"
                : "border-red-600! bg-red-50! text-red-600!",
            )}
          >
            {isActive ? "Hoạt động" : "Vô hiệu hóa"}
          </Tag>
        ),
      },
      {
        title: "ĐĂNG NHẬP LẦN CUỐI",
        dataIndex: "lastLoginAt",
        key: "lastLoginAt",
        width: 170,
        render: (lastLoginAt: string | null) => (
          <span className="text-[14px] text-slate-600 xl:text-[15px]">
            {formatUserLastLogin(lastLoginAt)}
          </span>
        ),
      },
      {
        title: "THAO TÁC",
        key: "actions",
        align: "right",
        width: 90,
        render: (_, user) => (
          <Space size={6}>
            <Tooltip title="Chỉnh sửa user">
              <Button
                type="text"
                size="small"
                aria-label={`Chỉnh sửa ${user.email}`}
                icon={<Edit className="h-4.5 w-4.5" />}
                onClick={() => navigate(ROUTE_PATHS.userEdit(user.id))}
                className="text-(--primary)!"
              />
            </Tooltip>
            <Tooltip title="Xóa user">
              <Button
                type="text"
                size="small"
                danger
                aria-label={`Xóa ${user.email}`}
                icon={<UserX className="h-4.5 w-4.5" />}
                onClick={() => setDeleteTarget(user)}
              />
            </Tooltip>
          </Space>
        ),
      },
    ],
    [navigate],
  );

  return (
    <div className="space-y-4!">
      <UserManagementHeader />

      <StatsGrid items={statsItems} />

      <UserManagementControls
        search={search}
        role={role}
        isActive={isActive}
        farmId={farmId}
        farms={summaryQuery.data?.farms ?? []}
        isLoadingFarms={summaryQuery.isFetching}
        onSearchChange={setSearch}
        onRoleChange={setRole}
        onStatusChange={setIsActive}
        onFarmChange={setFarmId}
        onOpenAuditLog={() => setIsAuditLogOpen(true)}
      />

      <AquaTable<UserManagementItem>
        rowKey="id"
        columns={columns}
        dataSource={users}
        isLoading={usersQuery.isLoading}
        isUpdating={isUpdatingUsers}
        pagination={{
          current: page,
          pageSize: take,
          total: usersQuery.data?.meta.itemCount ?? 0,
          showSizeChanger: true,
          pageSizeOptions: [5, 10, 20, 50],
          showTotal: (total) => `Tổng ${total} users`,
          onChange: setPagination,
        }}
        scroll={{ x: 1090 }}
        tableLayout="fixed"
      />

      <DeleteUserModal
        open={Boolean(deleteTarget)}
        user={deleteTarget}
        onClose={() => setDeleteTarget(null)}
      />

      <AuditLog
        open={isAuditLogOpen}
        onClose={() => setIsAuditLogOpen(false)}
      />
    </div>
  );
};

export default UserManagement;
