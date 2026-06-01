import { memo, useMemo } from "react";
import type { ReactNode } from "react";
import { Card, Empty, Tabs, Tag } from "antd";
import {
  Activity,
  AlertTriangle,
  ClipboardList,
  History,
  UsersRound,
} from "lucide-react";
import type {
  FarmDetailHistoryItem,
  FarmDetailPond,
  FarmDetailPondHealthStatus,
  FarmDetailReport,
  FarmDetailTechnician,
} from "@app/core/interfaces";

interface FarmDetailTabsProps {
  ponds: FarmDetailPond[];
  technicians: FarmDetailTechnician[];
  reports: FarmDetailReport[];
  history: FarmDetailHistoryItem[];
}

const healthTagMap: Record<
  FarmDetailPondHealthStatus,
  { label: string; className: string }
> = {
  normal: {
    label: "Bình thường",
    className: "border-(--primary)! text-(--primary)!",
  },
  warning: {
    label: "Cảnh báo",
    className: "border-[#c2673a]! text-[#a34b26]!",
  },
  critical: {
    label: "Nghiêm trọng",
    className: "border-red-500! text-red-600!",
  },
};

const dateTimeFormatter = new Intl.DateTimeFormat("vi-VN", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

const SectionLabel = ({ icon, label }: { icon: ReactNode; label: string }) => (
  <span className="inline-flex items-center gap-2">
    {icon}
    {label}
  </span>
);

const PondCard = memo(({ pond }: { pond: FarmDetailPond }) => {
  const healthTag = healthTagMap[pond.healthStatus];
  const alertCount = pond.alertSummary.critical + pond.alertSummary.warning;

  return (
    <div className="min-h-28 rounded-lg border border-(--border) bg-white p-4 transition-all duration-200 hover:border-(--primary) hover:shadow-[0_10px_24px_rgba(0,121,107,0.12)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="m-0 truncate text-[16px] font-bold text-slate-950">
            {pond.name}
          </h3>
          <div className="mt-4 text-[13px] font-semibold text-slate-600">
            {pond.currentCropLabel}
          </div>
          {alertCount > 0 ? (
            <div className="mt-2 flex items-center gap-1 text-[13px] font-bold text-red-600">
              <AlertTriangle className="h-4 w-4" />
              {alertCount} cảnh báo
            </div>
          ) : null}
        </div>

        <Tag
          className={`m-0 rounded-full px-3 py-1 font-bold ${healthTag.className}`}
        >
          {healthTag.label}
        </Tag>
      </div>
    </div>
  );
});

const TechnicianList = memo(
  ({ technicians }: { technicians: FarmDetailTechnician[] }) => {
    if (technicians.length === 0) {
      return <Empty description="Chưa có kỹ thuật viên được gán" />;
    }

    return (
      <div className="grid gap-3 lg:grid-cols-2 xl:grid-cols-3">
        {technicians.map((technician) => (
          <div
            key={technician.id}
            className="rounded-lg border border-(--border) bg-white p-4"
          >
            <div className="font-bold text-slate-950">
              {technician.fullName}
            </div>
            <div className="mt-1 text-sm font-semibold text-slate-600">
              {technician.email}
            </div>
            <div className="mt-3 text-sm text-slate-500">
              {technician.phone || "Chưa cập nhật số điện thoại"}
            </div>
          </div>
        ))}
      </div>
    );
  },
);

const ReportList = memo(({ reports }: { reports: FarmDetailReport[] }) => {
  if (reports.length === 0) {
    return <Empty description="Chưa có báo cáo cho farm này" />;
  }

  return (
    <div className="grid gap-3 lg:grid-cols-2 xl:grid-cols-3">
      {reports.map((report) => (
        <div
          key={report.id}
          className="rounded-lg border border-(--border) bg-white p-4"
        >
          <div className="font-bold text-slate-950">{report.title}</div>
          <div className="mt-2 text-sm text-slate-500">
            {dateTimeFormatter.format(new Date(report.createdAt))}
          </div>
        </div>
      ))}
    </div>
  );
});

const HistoryList = memo(
  ({ history }: { history: FarmDetailHistoryItem[] }) => {
    if (history.length === 0) {
      return <Empty description="Chưa có lịch sử thay đổi" />;
    }

    return (
      <div className="space-y-3">
        {history.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-2 rounded-lg border border-(--border) bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <div className="font-bold text-slate-950">{item.action}</div>
              <div className="mt-1 text-sm font-semibold text-slate-600">
                {item.user?.fullName || item.user?.email || "Hệ thống"}
              </div>
            </div>
            <div className="text-sm font-semibold text-slate-500">
              {dateTimeFormatter.format(new Date(item.createdAt))}
            </div>
          </div>
        ))}
      </div>
    );
  },
);

const FarmDetailTabs = ({
  ponds,
  technicians,
  reports,
  history,
}: FarmDetailTabsProps) => {
  const items = useMemo(
    () => [
      {
        key: "ponds",
        label: (
          <SectionLabel
            icon={<Activity className="h-4 w-4" />}
            label={`Danh sách Ponds (${ponds.length})`}
          />
        ),
        children:
          ponds.length > 0 ? (
            <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">
              {ponds.map((pond) => (
                <PondCard key={pond.id} pond={pond} />
              ))}
            </div>
          ) : (
            <Empty description="Farm chưa có pond" />
          ),
      },
      {
        key: "technicians",
        label: (
          <SectionLabel
            icon={<UsersRound className="h-4 w-4" />}
            label={`Kỹ thuật viên (${technicians.length})`}
          />
        ),
        children: <TechnicianList technicians={technicians} />,
      },
      {
        key: "reports",
        label: (
          <SectionLabel
            icon={<ClipboardList className="h-4 w-4" />}
            label={`Báo cáo (${reports.length})`}
          />
        ),
        children: <ReportList reports={reports} />,
      },
      {
        key: "history",
        label: (
          <SectionLabel
            icon={<History className="h-4 w-4" />}
            label={`Lịch sử thay đổi (${history.length})`}
          />
        ),
        children: <HistoryList history={history} />,
      },
    ],
    [history, ponds, reports, technicians],
  );

  return (
    <Card
      className="rounded-lg border-0 shadow-(--aquax-shadow-card)"
      classNames={{ body: "p-0!" }}
    >
      <Tabs
        items={items}
        defaultActiveKey="ponds"
        className="[&_.ant-tabs-nav]:m-0! [&_.ant-tabs-nav-list]:w-full [&_.ant-tabs-tab]:flex-1 [&_.ant-tabs-tab]:justify-center [&_.ant-tabs-tab]:py-4! [&_.ant-tabs-content-holder]:p-5!"
      />
    </Card>
  );
};

export default memo(FarmDetailTabs);
