import { memo } from "react";
import { Card } from "antd";
import { FileText, MapPin, UserRound } from "lucide-react";
import type { FarmDetail } from "@app/core/interfaces";

const dateFormatter = new Intl.DateTimeFormat("vi-VN", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

interface FarmDetailOverviewProps {
  farm: FarmDetail;
}

const DetailValue = ({ label, value }: { label: string; value: string }) => (
  <div>
    <div className="text-[12px] font-bold tracking-wide text-slate-500 uppercase">
      {label}
    </div>
    <div className="mt-1 text-[15px] font-bold text-slate-950">{value}</div>
  </div>
);

const FarmDetailOverview = ({ farm }: FarmDetailOverviewProps) => (
  <div className="grid gap-5 xl:grid-cols-3">
    <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
      <div className="mb-5 flex items-center gap-2 text-[18px] font-bold text-slate-950">
        <MapPin className="h-5 w-5 text-(--primary)" />
        Thông tin Farm
      </div>

      <div className="space-y-4">
        <DetailValue label="Khu vực" value={farm.region || "Chưa cập nhật"} />
        <DetailValue
          label="Diện tích"
          value={farm.areaSize ? `${farm.areaSize} hecta` : "Chưa cập nhật"}
        />
        <DetailValue
          label="Ngày thành lập"
          value={dateFormatter.format(new Date(farm.createdAt))}
        />
        <DetailValue
          label="Tổng số ponds"
          value={`${farm.summary.totalPonds} (${farm.summary.activePonds} đang hoạt động)`}
        />
      </div>
    </Card>

    <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
      <div className="mb-5 flex items-center gap-2 text-[18px] font-bold text-slate-950">
        <UserRound className="h-5 w-5 text-(--primary)" />
        Thông tin Chủ hộ
      </div>

      <div className="space-y-4">
        <DetailValue label="Họ và tên" value={farm.owner.fullName} />
        <DetailValue
          label="Số điện thoại"
          value={farm.owner.phone || "Chưa cập nhật"}
        />
        <DetailValue label="Email" value={farm.owner.email} />
      </div>
    </Card>

    <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
      <div className="mb-5 flex items-center gap-2 text-[18px] font-bold text-slate-950">
        <FileText className="h-5 w-5 text-(--primary)" />
        Ghi chú
      </div>

      <p className="m-0 text-[15px] leading-7 font-semibold text-slate-700">
        {farm.description || "Chưa có ghi chú cho farm này."}
      </p>
    </Card>
  </div>
);

export default memo(FarmDetailOverview);
