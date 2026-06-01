import { Button, Drawer, Input, Select, Tag, Tooltip, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  CalendarDays,
  RefreshCw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
} from "lucide-react";
import { useMemo } from "react";
import { AquaTable } from "@app/core/components";
import { type AuditLogItem, type JsonValue } from "@app/core/interfaces";
import { useAuditLogs } from "@app/core/hooks";
import {
  cn,
  formatAuditLogAction,
  formatAuditLogDateTime,
  getAuditLogActionClassName,
  getAuditLogRoleLabel,
  jsonToText,
} from "@app/core/libs";

interface AuditLogProps {
  open: boolean;
  onClose: () => void;
}

const AuditLog = ({ open, onClose }: AuditLogProps) => {
  const {
    page,
    take,
    search,
    action,
    entity,
    fromDate,
    toDate,
    auditLogsQuery,
    setSearch,
    setAction,
    setEntity,
    setFromDate,
    setToDate,
    setPagination,
    clearFilters,
  } = useAuditLogs(open);

  const auditLogList = auditLogsQuery.data;
  const auditLogs = auditLogList?.items ?? [];
  const meta = auditLogList?.meta;
  const isUpdating = auditLogsQuery.isFetching && !auditLogsQuery.isLoading;

  const actionOptions = useMemo(
    () =>
      (auditLogList?.actions ?? []).map((value) => ({
        label: formatAuditLogAction(value),
        value,
      })),
    [auditLogList?.actions],
  );

  const entityOptions = useMemo(
    () =>
      (auditLogList?.entities ?? []).map((value) => ({
        label: value,
        value,
      })),
    [auditLogList?.entities],
  );

  const columns = useMemo<ColumnsType<AuditLogItem>>(
    () => [
      {
        title: "THỜI GIAN",
        dataIndex: "createdAt",
        key: "createdAt",
        width: 190,
        render: (createdAt: string) => (
          <div className="flex items-center gap-2 text-[13px] font-semibold text-slate-700">
            <CalendarDays className="h-4 w-4 text-slate-500" />
            <span>{formatAuditLogDateTime(createdAt)}</span>
          </div>
        ),
      },
      {
        title: "ACTION",
        dataIndex: "action",
        key: "action",
        width: 210,
        render: (value: string) => (
          <Tooltip title={value}>
            <Tag
              className={cn(
                "m-0 max-w-45 truncate rounded-full px-3 py-1 text-[12px] font-bold",
                getAuditLogActionClassName(value),
              )}
            >
              {formatAuditLogAction(value)}
            </Tag>
          </Tooltip>
        ),
      },
      {
        title: "USER",
        key: "user",
        width: 230,
        render: (_, record) => {
          if (!record.user) {
            return (
              <div className="text-[14px] font-semibold text-slate-500">
                Anonymous / System
              </div>
            );
          }

          return (
            <div className="min-w-0">
              <div className="truncate text-[14px] font-bold text-slate-950">
                {record.user.name || record.user.email}
              </div>
              <div className="truncate text-[13px] text-slate-600">
                {record.user.email}
              </div>
              <div className="mt-1 flex flex-wrap gap-1">
                {record.user.roles.map((role) => (
                  <Tag key={role} className="m-0 rounded-full px-2 text-[11px]">
                    {getAuditLogRoleLabel(role)}
                  </Tag>
                ))}
              </div>
            </div>
          );
        },
      },
      {
        title: "ENTITY",
        key: "entity",
        width: 180,
        render: (_, record) => (
          <div className="min-w-0 text-[13px]">
            <div className="truncate font-semibold text-slate-800">
              {record.entity ?? "Không xác định"}
            </div>
            {record.entityId ? (
              <Tooltip title={record.entityId}>
                <div className="truncate text-slate-500">{record.entityId}</div>
              </Tooltip>
            ) : null}
          </div>
        ),
      },
      {
        title: "IP",
        dataIndex: "ipAddress",
        key: "ipAddress",
        width: 140,
        render: (ipAddress: string | null) => (
          <span className="text-[13px] font-semibold text-slate-700">
            {ipAddress ?? "N/A"}
          </span>
        ),
      },
      {
        title: "DETAILS",
        dataIndex: "metadata",
        key: "metadata",
        width: 260,
        render: (metadata: JsonValue | null) => {
          const text = jsonToText(metadata);

          return (
            <Tooltip
              title={<pre className="m-0 whitespace-pre-wrap">{text}</pre>}
            >
              <Typography.Text
                ellipsis
                className="block max-w-60 text-[13px] text-slate-600"
              >
                {text}
              </Typography.Text>
            </Tooltip>
          );
        },
      },
    ],
    [],
  );

  return (
    <Drawer
      open={open}
      onClose={onClose}
      size={980}
      title={
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#e8f7f4] text-(--primary)">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[18px] font-bold text-slate-950">
              Audit Log
            </div>
            <div className="text-[13px] font-medium text-slate-500">
              Theo dõi hoạt động bảo mật và thao tác quản trị
            </div>
          </div>
        </div>
      }
      extra={
        <Button
          icon={<RefreshCw className="h-4 w-4" />}
          loading={auditLogsQuery.isFetching}
          onClick={() => auditLogsQuery.refetch()}
          className="h-9 rounded-lg font-semibold"
        >
          Làm mới
        </Button>
      }
      styles={{
        body: { padding: 0, background: "#f6fbf9" },
      }}
    >
      <div className="space-y-4 p-5">
        <div className="rounded-lg bg-white p-4 shadow-(--aquax-shadow-card)">
          <div className="mb-3 flex items-center gap-2 text-[14px] font-bold text-slate-700">
            <SlidersHorizontal className="h-4 w-4 text-(--primary)" />
            Bộ lọc nhanh
          </div>
          <div className="grid gap-3 lg:grid-cols-4">
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              prefix={<Search className="mr-2 h-4.5 w-4.5 text-slate-500" />}
              placeholder="Tìm action, email, IP..."
              className="h-10 rounded-lg border-[#d7e6e1]! bg-[#f6fbf9]!"
            />
            <Select<string>
              allowClear
              value={action}
              onChange={(value) => setAction(value)}
              placeholder="Tất cả action"
              options={actionOptions}
              className="h-10 [&_.ant-select-selector]:h-10! [&_.ant-select-selector]:rounded-lg! [&_.ant-select-selector]:border-[#d7e6e1]! [&_.ant-select-selector]:bg-[#f6fbf9]!"
            />
            <Select<string>
              allowClear
              value={entity}
              onChange={(value) => setEntity(value)}
              placeholder="Tất cả entity"
              options={entityOptions}
              className="h-10 [&_.ant-select-selector]:h-10! [&_.ant-select-selector]:rounded-lg! [&_.ant-select-selector]:border-[#d7e6e1]! [&_.ant-select-selector]:bg-[#f6fbf9]!"
            />
            <Button
              onClick={clearFilters}
              className="h-10 rounded-lg font-semibold"
            >
              Xóa bộ lọc
            </Button>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <Input
              type="date"
              value={fromDate}
              max={toDate || undefined}
              onChange={(event) => setFromDate(event.target.value)}
              className="h-10 rounded-lg border-[#d7e6e1]! bg-[#f6fbf9]!"
            />
            <Input
              type="date"
              value={toDate}
              min={fromDate || undefined}
              onChange={(event) => setToDate(event.target.value)}
              className="h-10 rounded-lg border-[#d7e6e1]! bg-[#f6fbf9]!"
            />
          </div>
        </div>

        <AquaTable<AuditLogItem>
          rowKey="id"
          columns={columns}
          dataSource={auditLogs}
          isLoading={auditLogsQuery.isLoading}
          isUpdating={isUpdating}
          updatingText="Đang cập nhật audit log..."
          pagination={{
            current: page,
            pageSize: take,
            total: meta?.itemCount ?? 0,
            showSizeChanger: true,
            pageSizeOptions: [10, 20, 50, 100],
            showTotal: (total) => `Tổng ${total} audit logs`,
            onChange: setPagination,
          }}
          scroll={{ x: 1220, y: "calc(100vh - 420px)" }}
          expandable={{
            expandedRowRender: (record) => (
              <div className="grid gap-4 bg-[#f8fbfa] p-4 md:grid-cols-2">
                <div>
                  <div className="mb-2 text-xs font-bold tracking-wide text-slate-500">
                    METADATA
                  </div>
                  <pre className="m-0 max-h-56 overflow-auto rounded-lg bg-white p-3 text-xs text-slate-700">
                    {jsonToText(record.metadata)}
                  </pre>
                </div>
                <div>
                  <div className="mb-2 text-xs font-bold tracking-wide text-slate-500">
                    USER AGENT
                  </div>
                  <div className="rounded-lg bg-white p-3 text-xs leading-5 text-slate-700">
                    {record.userAgent ?? "Không có user agent"}
                  </div>
                </div>
              </div>
            ),
            rowExpandable: (record) =>
              Boolean(record.metadata) || Boolean(record.userAgent),
          }}
          className="[&_.ant-table-cell]:px-5! [&_.ant-table-cell]:py-4!"
        />
      </div>
    </Drawer>
  );
};

export default AuditLog;
