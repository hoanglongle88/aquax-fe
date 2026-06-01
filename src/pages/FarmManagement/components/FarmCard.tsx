import { Card, Progress, Tag } from "antd";
import { Activity, AlertTriangle, MapPin, Ticket } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";
import type { FarmManagementItem } from "@app/core/interfaces";
import FarmStatusTag from "./FarmStatusTag";

interface FarmCardProps {
  farm: FarmManagementItem;
}

const FarmCard = ({ farm }: FarmCardProps) => {
  const navigate = useNavigate();
  const activePercent =
    farm.pondSummary.total > 0
      ? Math.round((farm.pondSummary.active / farm.pondSummary.total) * 100)
      : 0;
  const openFarmDetail = () => navigate(ROUTE_PATHS.farmDetail(farm.id));

  return (
    <Card
      role="button"
      tabIndex={0}
      onClick={openFarmDetail}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openFarmDetail();
        }
      }}
      className="cursor-pointer rounded-lg border border-transparent! shadow-(--aquax-shadow-card) transition-all duration-300 ease-out transform-gpu hover:-translate-y-1 hover:border-(--primary)! hover:shadow-[0_18px_36px_rgba(0,121,107,0.18)] hover:transform-[perspective(1200px)_translateY(-4px)_rotateX(0.8deg)] focus-visible:border-(--primary)! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--primary)"
    >
      <div className="min-w-0">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <h2 className="m-0! truncate text-[22px] font-bold text-slate-950">
            {farm.name}
          </h2>
          <FarmStatusTag isActive={farm.isActive} />
        </div>

        <div className="mt-3 flex min-w-0 items-center gap-2 text-[15px] font-semibold text-slate-600">
          <MapPin className="h-4.5 w-4.5 shrink-0" />
          <span className="truncate">
            {farm.location || farm.region || "Chưa cập nhật vị trí"}
          </span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <div className="text-[12px] font-bold tracking-wide text-slate-500">
              CHỦ HỘ
            </div>
            <div className="mt-1 truncate text-[16px] font-bold text-slate-950">
              {farm.owner.fullName || farm.owner.email}
            </div>
          </div>
          <div>
            <div className="text-[12px] font-bold tracking-wide text-slate-500">
              DIỆN TÍCH
            </div>
            <div className="mt-1 text-[16px] font-bold text-slate-950">
              {farm.areaSize ? `${farm.areaSize} hecta` : "Chưa cập nhật"}
            </div>
          </div>
        </div>

        <div className="mt-5 border-t border-(--border) pt-5">
          <div className="mb-2 flex items-center justify-between gap-3 text-[14px] font-bold text-slate-700">
            <span>Trạng thái Ponds</span>
            <span className="font-semibold text-slate-600">
              {farm.pondSummary.active}/{farm.pondSummary.total} hoạt động
            </span>
          </div>
          <Progress
            percent={activePercent}
            showInfo={false}
            strokeColor="var(--primary)"
            railColor="#eef5f2"
          />
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-[#f5faf8] p-4">
            <div className="mb-2 flex items-center gap-2 text-[14px] font-semibold text-slate-600">
              <AlertTriangle className="h-4.5 w-4.5 text-red-600" />
              Cảnh báo
            </div>
            <div className="flex flex-wrap gap-2">
              {farm.alertSummary.critical > 0 ? (
                <Tag className="m-0 rounded-full border-red-500! text-red-600!">
                  {farm.alertSummary.critical} Critical
                </Tag>
              ) : null}
              {farm.alertSummary.warning > 0 ? (
                <Tag className="m-0 rounded-full border-[#c2673a]! text-[#a34b26]!">
                  {farm.alertSummary.warning} Warning
                </Tag>
              ) : null}
              {farm.alertSummary.critical === 0 &&
              farm.alertSummary.warning === 0 ? (
                <span className="font-semibold text-(--primary)">Không có</span>
              ) : null}
            </div>
          </div>

          <div className="rounded-lg bg-[#f5faf8] p-4">
            <div className="mb-2 flex items-center gap-2 text-[14px] font-semibold text-slate-600">
              <Ticket className="h-4.5 w-4.5 text-[#a34b26]" />
              Tickets
            </div>
            <div className="text-[20px] font-bold text-slate-950">
              {farm.ticketSummary.total}
              {farm.ticketSummary.overdue > 0 ? (
                <span className="ml-2 text-[14px] text-red-600">
                  ({farm.ticketSummary.overdue} quá hạn)
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 rounded-lg bg-[#f5faf8] p-4">
          <div className="flex items-center gap-2 text-[15px] font-semibold text-slate-600">
            <Activity className="h-4.5 w-4.5 text-(--primary)" />
            Thiết bị / Sensor
          </div>
          <div className="flex items-center gap-4 text-[15px] font-bold">
            <span className="text-(--primary)">
              ● {farm.sensorSummary.online}
            </span>
            {farm.sensorSummary.offline > 0 ? (
              <span className="text-red-600">
                ⌁ {farm.sensorSummary.offline}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default FarmCard;
