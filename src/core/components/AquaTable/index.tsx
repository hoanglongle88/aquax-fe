import { Card, Skeleton, Table } from "antd";
import { useMemo } from "react";
import { cn } from "@app/core/libs";
import type {
  ColumnsType,
  TablePaginationConfig,
  TableProps,
} from "antd/es/table";
import type { ColumnType } from "antd/es/table";

type SkeletonRow = {
  __aquaSkeletonKey: string;
};

type AquaTableLoadingMode = "skeleton" | "spin";

/**
 * Table dùng chung cho các màn hình quản lý.
 *
 * Giữ logic theo từng nghiệp vụ ở bên ngoài component này:
 * - khai báo `columns` trong page hoặc feature đang sở hữu dữ liệu;
 * - dùng prop `pagination` theo chuẩn AntD Table để gom current/pageSize/total/onChange/showTotal;
 * - chỉnh nội dung hiển thị bằng `pagination.showTotal` và `updatingText`.
 *
 * Ví dụ tối thiểu:
 * <AquaTable<User>
 *   rowKey="id"
 *   columns={columns}
 *   dataSource={users}
 *   isLoading={query.isLoading}
 *   isUpdating={query.isFetching && !query.isLoading}
 *   pagination={{
 *     current: page,
 *     pageSize: take,
 *     total: query.data?.meta.itemCount ?? 0,
 *     showSizeChanger: true,
 *     showTotal: (total) => `Tổng ${total} users`,
 *     onChange: setPagination,
 *   }}
 * />
 */
export interface AquaTableProps<T extends object> extends Omit<
  TableProps<T>,
  "loading"
> {
  /** Đang tải dữ liệu lần đầu. Mặc định render skeleton rows để tránh nhảy layout. */
  isLoading?: boolean;
  /** "skeleton" giữ layout ổn định bằng các dòng giả; "spin" dùng loader mặc định của AntD Table. */
  loadingMode?: AquaTableLoadingMode;
  /** Đang refetch/cập nhật dữ liệu trong khi vẫn còn data cũ để hiển thị. */
  isUpdating?: boolean;
  /** Nội dung banner khi `isUpdating=true`. */
  updatingText?: string;
  /** Override số dòng skeleton. Nếu không truyền sẽ lấy theo `pagination.pageSize`, fallback 5. */
  skeletonRows?: number;
  /** ClassName cho Card bao ngoài. */
  cardClassName?: string;
}

const tableClassName =
  "[&_.ant-table-thead>tr>th]:bg-(--muted)! [&_.ant-table-thead>tr>th]:text-[12px]! [&_.ant-table-thead>tr>th]:font-bold! [&_.ant-table-thead>tr>th]:tracking-widest! [&_.ant-table-cell]:px-4! [&_.ant-table-cell]:py-4! xl:[&_.ant-table-thead>tr>th]:text-[13px]! xl:[&_.ant-table-cell]:px-5! xl:[&_.ant-table-cell]:py-5! [&_.ant-table-pagination]:px-6!";

const getPaginationPageSize = (
  pagination: false | TablePaginationConfig | undefined,
) => {
  if (!pagination) {
    return undefined;
  }

  return pagination.pageSize ?? pagination.defaultPageSize;
};

function AquaTableSkeleton<T extends object>({
  columns,
  rows,
  scroll,
  tableLayout,
  size,
  className,
}: {
  columns?: ColumnsType<T>;
  rows: number;
  scroll?: TableProps<T>["scroll"];
  tableLayout?: TableProps<T>["tableLayout"];
  size?: TableProps<T>["size"];
  className?: string;
}) {
  const skeletonData = useMemo<SkeletonRow[]>(
    () =>
      Array.from({ length: rows }).map((_, index) => ({
        __aquaSkeletonKey: `aqua-table-skeleton-${index}`,
      })),
    [rows],
  );
  const skeletonColumns = useMemo<ColumnsType<SkeletonRow>>(
    () =>
      (columns ?? []).map((column, index) => {
        const sourceColumn = column as ColumnType<T>;

        // Chỉ copy các field an toàn cho layout. Không dùng lại render/sorter/title callback
        // của column gốc vì chúng được type theo T, không phải SkeletonRow.
        return {
          key: sourceColumn.key ?? `aqua-table-skeleton-column-${index}`,
          title:
            typeof sourceColumn.title === "function"
              ? undefined
              : sourceColumn.title,
          width: sourceColumn.width,
          align: sourceColumn.align,
          fixed: sourceColumn.fixed,
          render: () => <Skeleton.Input active block size="small" />,
        };
      }),
    [columns],
  );

  return (
    <Table<SkeletonRow>
      rowKey="__aquaSkeletonKey"
      columns={skeletonColumns}
      dataSource={skeletonData}
      pagination={false}
      scroll={scroll}
      size={size}
      tableLayout={tableLayout ?? "fixed"}
      className={cn(tableClassName, className)}
    />
  );
}

export function AquaTable<T extends object>({
  columns,
  dataSource,
  isLoading = false,
  loadingMode = "skeleton",
  isUpdating = false,
  updatingText = "Đang cập nhật dữ liệu...",
  skeletonRows,
  cardClassName,
  className,
  rowKey,
  expandable,
  pagination,
  ...tableProps
}: AquaTableProps<T>) {
  const skeletonRowCount =
    skeletonRows ?? getPaginationPageSize(pagination) ?? 5;

  return (
    <Card
      className={cn(
        "min-w-0 overflow-hidden rounded-lg border-0 shadow-(--aquax-shadow-card)",
        cardClassName,
      )}
      styles={{ body: { padding: 0 } }}
    >
      {isUpdating && !isLoading ? (
        <div className="border-b border-(--border) bg-[#f5faf8] px-6 py-2 text-sm font-semibold text-(--primary)">
          {updatingText}
        </div>
      ) : null}

      {isLoading && loadingMode === "skeleton" ? (
        <AquaTableSkeleton<T>
          columns={columns}
          rows={skeletonRowCount}
          scroll={tableProps.scroll}
          size={tableProps.size}
          tableLayout={tableProps.tableLayout}
          className={className}
        />
      ) : (
        <Table<T>
          {...tableProps}
          rowKey={rowKey}
          columns={columns}
          dataSource={dataSource}
          loading={isLoading && loadingMode === "spin"}
          expandable={expandable}
          pagination={pagination}
          className={cn(tableClassName, className)}
        />
      )}
    </Card>
  );
}
