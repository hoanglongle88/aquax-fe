import { ROUTE_PATHS } from "@app/core/constants";
import { useActiveCropQuery, usePondDetailQuery } from "@app/core/hooks";
import type { ActiveCrop, Pond, PondStatus } from "@app/core/interfaces";
import { CreateCropDrawer } from "../components";
import { Alert, Button, Card } from "antd";
import {
  ArrowLeft,
  Edit3,
  Calendar,
  FileText,
  Zap,
  Ticket,
  Droplets,
  Cpu,
  Bell,
  BarChart3,
} from "lucide-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const tabItems = [
  { label: "Chỉ số nước", icon: Droplets },
  { label: "Thiết bị", icon: Cpu },
  { label: "Feeding", icon: Calendar },
  { label: "Nhật ký", icon: FileText },
  { label: "Cảnh báo", icon: Bell },
  { label: "Tickets", icon: Ticket },
  { label: "Báo cáo", icon: BarChart3 },
];

const quickActions = [
  { label: "Nhập feeding", icon: Calendar },
  { label: "Thêm nhật ký", icon: FileText },
  { label: "Điều khiển", icon: Zap },
  { label: "Tạo ticket", icon: Ticket },
] as const;

const formatDate = (value: string) =>
  new Intl.DateTimeFormat("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).format(new Date(value));

const getCropOverviewData = (crop: ActiveCrop) => [
  { label: "Giống", value: "Chưa cập nhật" },
  { label: "Ngày nuôi", value: `${crop.cropDay} ngày` },
  {
    label: "Mật độ",
    value:
      crop.density !== null && crop.density !== undefined
        ? `${crop.density} con/m²`
        : "Chưa cập nhật",
  },
  {
    label: "Size tôm",
    value:
      crop.shrimpSize !== null && crop.shrimpSize !== undefined
        ? `${crop.shrimpSize}g`
        : "Chưa cập nhật",
  },
  { label: "Ngày thả", value: formatDate(crop.startDate) },
  { label: "Dự kiến thu", value: formatDate(crop.plannedEndDate) },
];

const getDisplayStatus = (
  status: PondStatus,
  hasActiveCrop: boolean,
  isCheckingCrop: boolean,
): PondStatus => {
  if (!isCheckingCrop && !hasActiveCrop && status === "ACTIVE") return "EMPTY";

  return status;
};

const PondDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const pondDetailQuery = usePondDetailQuery(id);
  const activeCropQuery = useActiveCropQuery(id);

  // Set mặc định tab "Thiết bị" trùng khớp hoàn toàn với ảnh UI
  const [activeTab, setActiveTab] = useState("Thiết bị");
  const [isCreateCropOpen, setIsCreateCropOpen] = useState(false);

  const handleBack = () => navigate(ROUTE_PATHS.PONDS);

  if (pondDetailQuery.isLoading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        Loading...
      </div>
    );
  }

  if (pondDetailQuery.isError || !pondDetailQuery.data) {
    return (
      <div className="p-4">
        <Alert type="error" message="Không thể tải chi tiết pond" />
      </div>
    );
  }

  const statusLabels: Record<Pond["status"], { label: string; className: string }> = {
    ACTIVE: { label: "Hoạt động", className: "bg-[#E6F4EA] text-[#137333]" },
    INACTIVE: {
      label: "Không hoạt động",
      className: "bg-slate-100 text-slate-700",
    },
    MAINTENANCE: {
      label: "Bảo trì",
      className: "bg-amber-100 text-amber-800",
    },
    HARVESTING: {
      label: "Thu hoạch",
      className: "bg-sky-100 text-sky-800",
    },
    EMPTY: {
      label: "Trống",
      className: "bg-slate-100 text-slate-700",
    },
  };

  const pond = pondDetailQuery.data;
  const hasActiveCrop = Boolean(activeCropQuery.data);
  const displayStatus = getDisplayStatus(
    pond.status,
    hasActiveCrop,
    activeCropQuery.isLoading,
  );
  const status = statusLabels[displayStatus];
  const overviewData = activeCropQuery.data
    ? getCropOverviewData(activeCropQuery.data)
    : [];

  return (
    <div className="w-full space-y-4!">
      {/* Header Section */}
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="space-y-2">
          <Button
            type="text"
            icon={<ArrowLeft className="h-4 w-4" />}
            onClick={handleBack}
            className="flex items-center gap-1 p-0! h-auto text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            Quay lại danh sách ponds
          </Button>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-slate-900 mb-0!">
                {pond.name}
              </h1>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${status.className}`}
              >
                {status.label}
              </span>
            </div>
            <p className="text-sm text-slate-500">
              {pond.farmName} • {pond.size} m² • Độ sâu {pond.depth}m
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button
            type="default"
            loading={activeCropQuery.isLoading}
            onClick={() => {
              if (!hasActiveCrop) {
                setIsCreateCropOpen(true);
              }
            }}
            className="h-10 rounded-lg border-slate-300 px-4 text-sm font-medium text-slate-700 bg-white hover:bg-slate-50"
          >
            {hasActiveCrop ? "Xem vụ nuôi" : "Tạo vụ nuôi"}
          </Button>
          <Button
            type="primary"
            icon={<Edit3 className="h-4 w-4" />}
            onClick={() => navigate(ROUTE_PATHS.pondEdit(pond.id))}
            className="h-10 rounded-lg bg-[#115E59] border-[#115E59] hover:bg-[#0F524E] px-4 text-sm font-medium text-white flex items-center gap-1.5"
          >
            Chỉnh sửa
          </Button>
        </div>
      </div>

      {/* Vụ nuôi hiện tại (Overview Dashboard) */}
      <Card
        className="rounded-xl border border-slate-100 bg-white shadow-sm"
        styles={{ body: { padding: "24px" } }}
      >
        <h3 className="text-base font-bold text-slate-900 mb-4">
          Vụ nuôi hiện tại
        </h3>
        {activeCropQuery.isLoading ? (
          <div className="text-sm font-medium text-slate-500">
            Đang tải dữ liệu vụ nuôi...
          </div>
        ) : hasActiveCrop ? (
          <div className="grid grid-cols-2 gap-y-4 gap-x-2 sm:grid-cols-3 lg:grid-cols-6">
            {overviewData.map((item) => (
              <div key={item.label} className="space-y-1">
                <p className="text-[11px] font-medium uppercase tracking-wider text-slate-400">
                  {item.label}
                </p>
                <p className="text-base font-bold text-slate-900">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-3 rounded-lg bg-[#f3faf8] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="m-0! text-sm font-bold text-slate-900">
                Chưa có vụ nuôi hiện tại
              </p>
              <p className="m-0! mt-1 text-sm text-slate-500">
                Tạo vụ nuôi để bắt đầu theo dõi ngày nuôi, mật độ và size tôm.
              </p>
            </div>
            <Button
              type="primary"
              onClick={() => setIsCreateCropOpen(true)}
              className="h-10 rounded-lg px-4 text-sm font-bold"
            >
              Tạo vụ nuôi
            </Button>
          </div>
        )}
      </Card>

      {/* Main Tabs Navigation & Content */}
      <Card
        className="rounded-xl border border-slate-100 bg-white shadow-sm overflow-hidden"
        styles={{ body: { padding: "0px" } }}
      >
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-100 overflow-x-auto scrollbar-none bg-white px-2">
          {tabItems.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.label === activeTab;
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActiveTab(tab.label)}
                className={`flex items-center gap-2 px-4 py-3.5 text-sm font-medium whitespace-nowrap transition-all border-b-2 -mb-px ${
                  isActive
                    ? "border-[#115E59] text-[#115E59] bg-[#F2F8F8]"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content Area */}
        <div className="p-4 md:p-6 space-y-3 bg-[#FAFAFA]">
          <div className="p-6 text-center text-sm text-slate-400">
            Nội dung tab "{activeTab}" đang được phát triển.
          </div>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="space-y-3">
        <h3 className="text-base font-bold text-slate-900">Quick Actions</h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Button
                key={action.label}
                type="default"
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white text-slate-700 font-medium hover:border-[#115E59] hover:text-[#115E59] shadow-sm text-sm"
              >
                <Icon className="h-4 w-4 text-slate-500" />
                {action.label}
              </Button>
            );
          })}
        </div>
      </div>

      <CreateCropDrawer
        open={isCreateCropOpen}
        pond={pond}
        onClose={() => setIsCreateCropOpen(false)}
      />
    </div>
  );
};

export default PondDetail;
