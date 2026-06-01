import { Button, Card } from "antd";
import { Activity, CalendarPlus, Fish } from "lucide-react";
import type { MouseEventHandler } from "react";
import { useNavigate } from "react-router-dom";
import type { PondManagementItem, PondStatus } from "@app/core/interfaces";
import { ROUTE_PATHS } from "@app/core/constants";
import PondStatusTag from "./PondStatusTag";

interface PondCardProps {
  pond: PondManagementItem;
  onCreateCrop?: (pond: PondManagementItem) => void;
}

const formatArea = (value: number | null | undefined) => {
  if (value === null || value === undefined) return "Chưa cập nhật diện tích";

  return `${value.toLocaleString("vi-VN")} m²`;
};

const getDisplayStatus = (
  status: PondStatus,
  hasActiveCrop: boolean,
): PondStatus => {
  if (!hasActiveCrop && status === "ACTIVE") return "EMPTY";

  return status;
};

const PondCard = ({ pond, onCreateCrop }: PondCardProps) => {
  const navigate = useNavigate();
  const handleOpenDetail = () => navigate(ROUTE_PATHS.pondDetail(pond.id));
  const hasActiveCrop = Boolean(pond.currentCrop);
  const sensorTotal = pond.sensorSummary?.total ?? pond.sensorCount ?? 0;
  const deviceTypes = pond.deviceTypeSummary ?? [];
  const fallbackDeviceTotal =
    pond.deviceSummary?.total ?? pond.deviceCount ?? deviceTypes.length;
  const displayStatus = getDisplayStatus(pond.status, hasActiveCrop);
  const handleCreateCrop: MouseEventHandler<HTMLElement> = (event) => {
    event.stopPropagation();
    onCreateCrop?.(pond);
  };

  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={handleOpenDetail}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleOpenDetail();
        }
      }}
      className="min-h-[420px] cursor-pointer rounded-2xl border border-slate-100! bg-white shadow-[0_12px_34px_rgba(15,23,42,0.08)] transition-all duration-300 ease-out transform-gpu hover:-translate-y-1 hover:border-(--primary)! hover:shadow-[0_18px_36px_rgba(0,121,107,0.18)] hover:transform-[perspective(1200px)_translateY(-4px)_rotateX(0.8deg)] focus-visible:border-(--primary)! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
      styles={{ body: { padding: 0 } }}
    >
      <div className="flex h-full min-w-0 flex-col p-6 sm:p-8">
        <div className="min-w-0">
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <h2 className="m-0! truncate text-[22px] font-bold text-slate-950">
              {pond.name}
            </h2>
            <PondStatusTag status={displayStatus} />
          </div>

          <div className="mt-3 flex min-w-0 flex-wrap items-center gap-2 text-[15px] font-semibold text-slate-600">
            <span className="truncate">{pond.farmName}</span>
            <span className="text-slate-400">•</span>
            <span>{formatArea(pond.size)}</span>
          </div>
        </div>

        <div className="mt-7 rounded-lg bg-[#f3faf8] px-5 py-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Fish className="h-5 w-5 text-(--primary)" />
              <h3 className="m-0! text-[16px] font-bold text-slate-950">
                Vụ nuôi hiện tại
              </h3>
            </div>

            {!hasActiveCrop && onCreateCrop ? (
              <Button
                type="primary"
                size="small"
                icon={<CalendarPlus className="h-4 w-4" />}
                onClick={handleCreateCrop}
                className="rounded-lg px-3 font-bold"
              >
                Tạo vụ nuôi
              </Button>
            ) : null}
          </div>

          {hasActiveCrop ? (
            <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              <div>
                <p className="m-0! text-[16px] font-medium leading-tight text-slate-600">
                  Giống:
                </p>
                <p className="m-0! mt-1 text-[16px] font-bold leading-tight text-slate-950">
                  {pond.cropSpecies ?? "Chưa cập nhật"}
                </p>
              </div>

              <div>
                <p className="m-0! text-[16px] font-medium leading-tight text-slate-600">
                  Ngày nuôi:
                </p>
                <p className="m-0! mt-1 text-[16px] font-bold leading-tight text-slate-950">
                  {pond.cultivationDays ?? "Chưa cập nhật"}
                </p>
              </div>

              <div>
                <p className="m-0! text-[16px] font-medium leading-tight text-slate-600">
                  Mật độ:
                </p>
                <p className="m-0! mt-1 text-[16px] font-bold leading-tight text-slate-950">
                  {pond.cropDensity ?? "Chưa cập nhật"}
                </p>
              </div>

              <div>
                <p className="m-0! text-[16px] font-medium leading-tight text-slate-600">
                  Size:
                </p>
                <p className="m-0! mt-1 text-[16px] font-bold leading-tight text-slate-950">
                  {pond.specimenSize ?? "Chưa cập nhật"}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex min-h-24 items-center text-[16px] font-semibold text-slate-500">
              Chưa có vụ nuôi
            </div>
          )}
        </div>

        <div className="mt-6 space-y-4">
          <div className="flex min-h-13 items-center justify-between gap-4 rounded-md bg-[#f3faf8] px-4 py-3">
            <span className="text-[16px] font-medium text-slate-600">
              Sensors
            </span>
            <span className="text-[18px] font-bold text-(--primary)">
              {sensorTotal}
            </span>
          </div>

          <div className="flex min-h-13 items-center justify-between gap-4 rounded-md bg-[#f3faf8] px-4 py-3">
            <span className="text-[16px] font-medium text-slate-600">
              Thiết bị
            </span>

            <div className="flex min-w-0 flex-wrap items-center justify-end gap-x-5 gap-y-2 text-[16px] font-medium text-slate-950">
              {deviceTypes.length > 0 ? (
                deviceTypes.map((deviceType) => (
                  <span
                    key={deviceType.type}
                    className="inline-flex items-center gap-2 whitespace-nowrap"
                  >
                    <Activity className="h-5 w-5 text-(--primary)" />
                    {deviceType.label}
                  </span>
                ))
              ) : (
                <span className="text-slate-500">
                  {fallbackDeviceTotal > 0
                    ? `${fallbackDeviceTotal} thiết bị`
                    : "Chưa cập nhật"}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default PondCard;
