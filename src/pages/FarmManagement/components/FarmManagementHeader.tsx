import { Button } from "antd";
import { Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";

const FarmManagementHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="mb-0 flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-[26px] leading-tight font-bold text-slate-950 lg:text-[28px]">
          Quản lý Farms
        </h1>
        <p className="mt-1 text-[16px] text-slate-600 lg:text-[18px]">
          Quản lý thông tin và hoạt động các nông trại
        </p>
      </div>

      <Button
        type="primary"
        icon={<Plus className="h-5 w-5" />}
        onClick={() => navigate(ROUTE_PATHS.FARMS_CREATE)}
        className="h-11 rounded-lg px-5 text-[15px] font-bold sm:h-12 sm:text-[16px]"
      >
        Tạo Farm mới
      </Button>
    </div>
  );
};

export default FarmManagementHeader;
