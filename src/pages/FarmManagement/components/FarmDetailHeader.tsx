import { memo } from "react";
import { Button } from "antd";
import { ArrowLeft, Edit3, MapPin } from "lucide-react";
import type { FarmDetail } from "@app/core/interfaces";
import FarmStatusTag from "./FarmStatusTag";

interface FarmDetailHeaderProps {
  farm: FarmDetail;
  onBack: () => void;
  onEdit: () => void;
}

const FarmDetailHeader = ({ farm, onBack, onEdit }: FarmDetailHeaderProps) => (
  <div className="space-y-4">
    <Button
      type="text"
      icon={<ArrowLeft className="h-4.5 w-4.5" />}
      onClick={onBack}
      className="h-9 px-0! text-[15px] font-bold text-slate-600!"
    >
      Quay lại danh sách farms
    </Button>

    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
      <div className="min-w-0">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <h1 className="mb-0! truncate text-[28px] leading-tight font-bold text-slate-950">
            {farm.name}
          </h1>
          <FarmStatusTag isActive={farm.isActive} />
        </div>

        <div className="mt-3 flex min-w-0 items-center gap-2 text-[15px] font-semibold text-slate-600">
          <MapPin className="h-4.5 w-4.5 shrink-0" />
          <span className="truncate">
            {farm.location || farm.region || "Chưa cập nhật vị trí"}
          </span>
        </div>
      </div>

      <Button
        type="primary"
        icon={<Edit3 className="h-4.5 w-4.5" />}
        onClick={onEdit}
        className="h-11 rounded-lg px-5 text-[15px] font-bold"
      >
        Chỉnh sửa
      </Button>
    </div>
  </div>
);

export default memo(FarmDetailHeader);
